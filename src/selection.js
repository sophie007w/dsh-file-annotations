function textPart(box,range) {
  const local = document.createRange()
  local.selectNodeContents(box)
  if (box.contains(range.startContainer)) local.setStart(range.startContainer,range.startOffset)
  if (box.contains(range.endContainer)) local.setEnd(range.endContainer,range.endOffset)
  const exact=local.toString()
  if (!exact.trim()) return
  const prefix=document.createRange()
  prefix.selectNodeContents(box)
  prefix.setEnd(local.startContainer,local.startOffset)
  const start=prefix.toString().length, full=box.textContent, end=start+exact.length
  if (full.slice(start,end)!==exact) throw Error("选区发生变化，请重新选择")
  return {page:box.closest("[data-pdf-preview] [data-page-number]")?.dataset.pageNumber,start,exact,
    left:full.slice(Math.max(start-24,0),start),right:full.slice(end,end+24)}
}

function captureText(body,range) {
  if(!range){
    const sel=window.getSelection()
    if(!sel?.rangeCount||sel.isCollapsed)return
    range=sel.getRangeAt(0)
  }
  if (!body.contains(range.startContainer)||!body.contains(range.endContainer)) return
  const container=node=>(node.parentElement?.closest("[data-document-markdown],.textLayer"))
  const first=container(range.startContainer),last=container(range.endContainer)
  if (!first||!last) return
  let parts=[],loc
  if (first.hasAttribute("data-document-markdown") && first===last) {
    const part=textPart(first,range)
    if (!part) return
    parts=[part]
    const headings=[]
    for (const h of first.querySelectorAll("h1,h2,h3,h4,h5,h6")) {
      if (range.comparePoint(h,0)>0) break
      const level=Number(h.tagName.slice(1))
      headings.length=level
      headings[level-1]=h.textContent.trim().slice(0,50)
    }
    const paras=[...first.querySelectorAll("p,li,pre,tr")]
    const n=paras.findIndex(p=>p.contains(range.startContainer))
    const before=document.createRange()
    before.selectNodeContents(paras[n]||first)
    before.setEnd(range.startContainer,range.startOffset)
    const offset=Array.from(before.toString()).length+1
    const last=paras.findIndex(p=>p.contains(range.endContainer))
    before.selectNodeContents(paras[last]||first)
    before.setEnd(range.endContainer,range.endOffset)
    const end=Array.from(before.toString()).length
    const extent=last===n?"第 "+offset+"–"+end+" 字":"第 "+offset+" 字至"+(last>=0?"第 "+(last+1)+" 段":"正文")+"第 "+end+" 字"
    loc=[...headings,n>=0?"第 "+(n+1)+" 段":"正文",extent].filter(Boolean).join(" › ")
  } else {
    for (const page of body.querySelectorAll("[data-pdf-preview] [data-page-number]")) {
      if(!range.intersectsNode(page)) continue
      const layer=page.querySelector(".textLayer")
      if(!layer?.textContent.trim()) throw Error("部分页面没有可读文字，请分段选择或框选")
      const part=textPart(layer,range)
      if (part){
        part.from=Array.from(layer.textContent.slice(0,part.start)).length+1
        parts.push(part)
      }
    }
    if(!parts.length)return
    if(parts.some((p,i)=>i && +p.page!==+parts[i-1].page+1)) throw Error("中间页未完整加载，请分开选取")
    loc=parts.map(p=>"预览第 "+p.page+" 页 · 第 "+p.from+"–"+(p.from+Array.from(p.exact).length-1)+" 字").join("，")
  }
  const text=parts.map(p=>(parts.length>1?"[第 "+p.page+" 页] ":"")+p.exact).join("\n")
  if(text.length>6000)throw Error("选区超过 6000 字符，请分段批注")
  return {kind:"text",parts,text,loc}
}

function textRange(body,part) {
  const box=body.querySelector(part.page?'[data-pdf-preview] [data-page-number="'+part.page+'"] .textLayer':"[data-document-markdown]")
  if (!box) return
  const start=findText(box.textContent,part)
  if(start<0)return
  return rangeIn(box,start,start+part.exact.length)
}
function rangeIn(box,start,end){
  const walker=document.createTreeWalker(box,NodeFilter.SHOW_TEXT)
  const range=document.createRange()
  let n,offset=0,started=false
  while((n=walker.nextNode())){
    const next=offset+n.length
    if(!started&&next>start){ range.setStart(n,start-offset);started=true }
    if(started&&next>=end){range.setEnd(n,end-offset);return range}
    offset=next
  }
}

function readCells(body) {
  const sheet=body.querySelector(".luckysheet-sheets-item-active .luckysheet-sheets-item-name")?.textContent.trim()
  const address=body.querySelector(".fortune-name-box")?.textContent.trim()
  if (!sheet || !/^[A-Z]{1,3}[1-9]\d*(?::[A-Z]{1,3}[1-9]\d*)?$/.test(address)) throw Error("请先在工作表中选中一个单元格或连续范围")
  const value=body.querySelector(".fortune-fx-input")?.textContent||""
  const text=address.includes(":")||/^\s*=/.test(value)?"":value
  return {kind:"cells",sheet,address,loc:sheet+" · "+address,text}
}

function captureRegion(canvas,rect) {
  const [x,y,x2,y2]=rect, w=(x2-x)*canvas.width, h=(y2-y)*canvas.height
  const b=canvas.getBoundingClientRect()
  if ((x2-x)*b.width<10 || (y2-y)*b.height<10 || !w || !h) throw Error("选区太小，请重新框选")
  const out=document.createElement("canvas"), scale=Math.min(1,1024/Math.max(w,h))
  out.width=Math.ceil(w*scale);out.height=Math.ceil(h*scale)
  out.getContext("2d").drawImage(canvas,x*canvas.width,y*canvas.height,w,h,0,0,out.width,out.height)
  const page=canvas.closest("[data-pdf-preview] [data-page-number]").dataset.pageNumber
  const pct=v=>(v*100).toFixed(1)+"%"
  const loc="预览第 "+page+" 页 · 距左 "+pct(x)+"，距顶 "+pct(y)+"，宽 "+pct(x2-x)+"，高 "+pct(y2-y)
  return {kind:"region",page,rect,loc,text:"框选区域",image:out.toDataURL("image/png")}
}

function rectangles(body,note) {
  if(note.kind==="text")return note.parts.flatMap(part=>Array.from(textRange(body,part)?.getClientRects()||[]))
  if(note.kind==="region"||note.kind==="area"&&note.rect){
    const b=body.querySelector(note.kind==="area"?"iframe[data-html-preview]":'[data-pdf-preview] [data-page-number="'+note.page+'"] canvas')?.getBoundingClientRect()
    if (b) {
      const [x,y,u,v]=note.rect
      return [new DOMRect(b.left+b.width*x,b.top+b.height*y,(u-x)*b.width,(v-y)*b.height)]
    }
  }
  return []
}

// Allocate distinct visible slots in reading order, moving the entire tail up
// when a cluster would overrun the bottom. Extra pins start a new column.
export function pinPositions(tops,top,bottom){
  const slots=Math.max(1,Math.floor((bottom-top-24)/24)+1)
  const sorted=tops.map((y,i)=>({y,i})).sort((a,b)=>a.y-b.y)
  const result=[]
  for(let start=0;start<sorted.length;start+=slots){
    const column=sorted.slice(start,start+slots)
    let next=top
    column.forEach(({y,i},row)=>{
      const last=bottom-24*(column.length-row)
      const position=Math.max(next,Math.min(y,last))
      result[i]={top:position,column:start/slots}
      next=position+24
    })
  }
  return result
}
function draw(s) {
  const {body,layer}=s
  layer.replaceChildren()
  if (!active(s)||!s.version||changed(s)) return
  const clip=body.getBoundingClientRect(),pins=[]
  for (const note of [...(s.notes||[]),...(s.flash?[s.flash]:[])]) {
    if(note.version!==s.version||!sameFile(note,s))continue
    let top
    for(const b of rectangles(body,note)) {
      const x=Math.max(b.left,clip.left),y=Math.max(b.top,clip.top)
      const width=Math.min(b.right,clip.right)-x, height=Math.min(b.bottom,clip.bottom)-y
      if(width<=0||height<=0)continue
      const mark=node("div",note.rect?"dfa-box":"dfa-highlight")
      Object.assign(mark.style,{left:x+"px",top:y+"px",width:width+"px",height:height+"px"})
      if(note===s.flash)mark.classList.add("dfa-flash")
      layer.append(mark)
      top??=y
    }
    if(top==null||note===s.flash)continue
    const pin=button(String(note.no),()=>edit(s,note),"dfa-pin")
    pin.title="批注 #"+note.no+" · "+note.loc
    pins.push({pin,top})
  }
  const positions=pinPositions(pins.map(p=>p.top),clip.top,clip.bottom)
  pins.forEach(({pin},i)=>{
    pin.style.top=positions[i].top+"px"
    pin.style.left=(clip.right-30-positions[i].column*32)+"px"
    layer.append(pin)
  })
}

function frameMode(s) {
  dismiss()
  const cover=node("div","dfa-cover")
  const hint=node("div","dfa-tip","拖动框选一页内的内容　Esc 退出")
  const outline=node("div","dfa-box")
  const bounds=s.body.getBoundingClientRect()
  Object.assign(cover.style,{left:bounds.left+"px",top:bounds.top+"px",width:bounds.width+"px",height:bounds.height+"px"})
  cover.append(hint,outline)
  document.body.append(cover)
  popup={s,el:cover}
  let canvas, start, b
  cover.onpointerdown=e=>{
    canvas=[...s.body.querySelectorAll("[data-pdf-preview] [data-page-number] canvas")].find(c=>{
      const r=c.getBoundingClientRect()
      return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom
    })
    if(!canvas)return
    b=canvas.getBoundingClientRect()
    start=e
    cover.setPointerCapture(e.pointerId)
    e.preventDefault()
  }
  cover.onpointermove=e=>{
    if(!start)return
    const [x,y,u,v]=rectOf(start,e,b)
    Object.assign(outline.style,{left:b.left+x*b.width+"px",top:b.top+y*b.height+"px",width:(u-x)*b.width+"px",height:(v-y)*b.height+"px"})
  }
  cover.onpointercancel=()=>dismiss()
  cover.onpointerup=e=>{
    dismiss()
    try{
      if(!canvas?.isConnected||!start||canvas.getBoundingClientRect().top!==b.top)throw Error("请在已加载的页面内框选")
      edit(s,fresh(s,captureRegion(canvas,rectOf(start,e,b))))
    } catch(err){notify(s,err.message)}
  }
}

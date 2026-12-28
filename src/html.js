// Never interact with the opaque page. Build an inert text-only outline in a detached template.
// No markup, URL, style, handler or attribute from that template is inserted into the application.
async function htmlOutline(s,target){
  const current=popup
  const bytes=await fileBytes(s)
  if(current!==popup)return
  if(bytes.length>2*1024*1024)throw Error("页面过大，请使用区域批注")
  const tpl=document.createElement("template")
  tpl.innerHTML=new TextDecoder("utf-8",{fatal:true}).decode(bytes)
  const tree=tpl.content
  tree.querySelectorAll("script,style,link,base,meta,template,noscript,iframe,svg,object,embed,textarea,select,input,[hidden],[aria-hidden=true]").forEach(e=>e.remove())
  const elements=Array.from(tree.querySelectorAll("nav,header,footer,main,article,section,aside,form,h1,h2,h3,h4,h5,h6,a,button,p,li,img,[role=button],label,div,span,td"))
  if(elements.length>2500)throw Error("页面元素过多，请使用区域批注")
  const el=panel(s,"选择网页元素")
  el.append(node("p","dfa-muted","静态结构预览 · 按源码顺序列出，点击只选择，不执行页面操作。动态内容请用区域批注。"))
  const list=node("div","dfa-list")
  el.append(list)
  const buttons=new Map()
  let heading="",found=false
  for(const [index,item] of elements.entries()){
    const tag=item.localName
    if(tag==="span"&&item.children.length&&!item.getAttribute("role"))continue
    const text=(item.textContent||item.getAttribute("alt")||item.getAttribute("aria-label")||"").replace(/\s+/gu," ").trim()
    if(!text||text.length>6000)continue
    if(/^h\d$/.test(tag))heading=text.slice(0,60)
    const path=[]
    for(let n=item;n&&n.nodeType===1;n=n.parentElement){
      const pos=Array.from(n.parentNode.children).indexOf(n)+1
      path.unshift(n.localName+"["+pos+"]")
    }
    const locator=path.join(" › ")
    const width=Math.round(s.body.getBoundingClientRect().width)
    const loc="静态网页 · "+(heading?heading+" · ":"")+locator+" · 预览宽 "+width+"px"
    const b=button("",()=>edit(s,fresh(s,{kind:"element",index,locator,text,loc})),"dfa-file dfa-element")
    b.append(node("div","dfa-muted",locator),node("div","dfa-snippet",text))
    const parent=buttons.get(item.parentElement?.closest("section,article,main,nav,header,footer,div,form"))
    if(parent){
      const group=node("div","dfa-element-pair")
      group.append(b,button("上层容器",()=>{
        list.querySelector(".dfa-selected")?.classList.remove("dfa-selected")
        parent.classList.add("dfa-selected")
        parent.scrollIntoView({block:"center"});parent.focus()
      }))
      list.append(group)
    }else list.append(b)
    buttons.set(item,b)
    if(target&&(target.locator===locator||target.loc.includes(" · "+locator+" · "))&&target.text===text){
      b.classList.add("dfa-selected")
      b.scrollIntoView({block:"center"})
      found=true
    }
  }
  if(target&&!found)el.append(node("p","dfa-warn","页面结构已变化，请重新选择。"))
  if(!list.childElementCount)el.append(node("p","dfa-muted","未找到静态文字，请用区域批注。"))
}

function htmlBox(s){
  const frame=s.body.querySelector("iframe[data-html-preview]")
  if(!frame)throw Error("请切换至网页预览")
  dismiss()
  const bounds=frame.getBoundingClientRect()
  const cover=node("div","dfa-cover"),outline=node("div","dfa-box")
  Object.assign(cover.style,{top:bounds.top+"px",left:bounds.left+"px",width:bounds.width+"px",height:bounds.height+"px"})
  cover.append(outline,node("div","dfa-tip","框选当前可见区域 · 不含截图 · Esc 退出"))
  document.body.append(cover)
  popup={s,el:cover}
  let start
  cover.onpointerdown=e=>{start=e;cover.setPointerCapture(e.pointerId);e.preventDefault()}
  cover.onpointermove=e=>{
    if(!start)return
    const [x,y,u,v]=rectOf(start,e,bounds)
    Object.assign(outline.style,{top:bounds.top+y*bounds.height+"px",left:bounds.left+x*bounds.width+"px",width:(u-x)*bounds.width+"px",height:(v-y)*bounds.height+"px"})
  }
  cover.onpointercancel=dismiss
  cover.onpointerup=e=>{
    dismiss()
    try{
      if(!start||Math.abs(start.x-e.x)<10||Math.abs(start.y-e.y)<10)throw Error("请拖动选取更大区域")
      const rect=rectOf(start,e,bounds)
      const loc="网页区域 · 可视窗口 "+Math.round(bounds.width)+"×"+Math.round(bounds.height)+" · 左上至右下 "+rect.map(x=>Math.round(100*x)+"%").join("、")
      edit(s,fresh(s,{kind:"area",loc,rect,text:"仅指框选时的可见区域，未附图。滚动位置或动态布局变化后请重新核对。"}))
    }catch(err){notify(s,err.message)}
  }
}

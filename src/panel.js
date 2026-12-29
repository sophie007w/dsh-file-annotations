function node(tag,cls="",text=""){
  const el=document.createElement(tag)
  el.className=cls
  el.textContent=text
  return el
}
function button(text,action,cls=""){
  const el=node("button","dfa-button "+cls,text)
  el.type="button"
  el.onclick=async e=>{
    const s=popup?.s
    el.disabled=true
    try{await action(e)}catch(err){notify(s,err.message)}
    finally{el.disabled=false}
  }
  return el
}
function row(...items){const el=node("div","dfa-row");el.append(...items);return el}
function dismiss(restore=true){
  const old=popup
  stopReading?.()
  popup=null
  old?.el.remove()
  if(restore&&old?.focusBack?.isConnected)old.focusBack.focus({preventScroll:true})
}
function notify(s,text){
  if(!s||!active(s))return
  for(const v of views) v.toast?.remove()
  const t=node("div","dfa-toast",text)
  t.role="status";t.setAttribute("aria-live","polite")
  document.body.append(t)
  s.toast=t
  setTimeout(()=>t.remove(),4200)
}
function panel(s,title){
  const focusBack=popup?.focusBack||s.button
  dismiss(false)
  const el=node("section","dfa-panel")
  el.role="dialog";el.setAttribute("aria-label",title)
  const close=button("×",dismiss,"dfa-close")
  close.setAttribute("aria-label","关闭")
  el.append(row(node("strong","dfa-title",title),close))
  document.body.append(el)
  popup={s,el,focusBack}
  queueMicrotask(()=>{if(el.isConnected&&!el.contains(document.activeElement))close.focus({preventScroll:true})})
  return el
}
function offer(s,n,r,keyboard=false){
  dismiss()
  const el=row(button("仅引用",()=>commit(s,n)),button("写批注",()=>edit(s,n),"dfa-primary"))
  el.classList.add("dfa-offer")
  document.body.append(el)
  el.style.left=Math.max(8,Math.min(innerWidth-el.offsetWidth-10,r.left))+"px"
  el.style.top=(r.bottom+65<innerHeight?r.bottom+6:Math.max(8,r.top-54))+"px"
  el.setAttribute("role","toolbar")
  el.setAttribute("aria-label","所选文字")
  popup={s,el,offer:true,focusBack:keyboard?s.button:null}
  if(keyboard)el.firstElementChild.focus({preventScroll:true})
}
function edit(s,item) {
  if(!unfinished.has(s.key))unfinished.set(s.key,new Map())
  const pending=unfinished.get(s.key)
  const n={...(pending.get(item.id)||item)}
  const el=panel(s,n.no?"批注 #"+n.no:"写批注")
  popup.editing=true
  if(innerWidth>720&&s.body&&n.kind!=="cells"){
    const target=rectangles(s.body,n)[0]
    if(target&&target.top<innerHeight/2) {
      el.style.top="auto"
      el.style.bottom="28px"
      el.style.maxHeight=Math.max(250,innerHeight-target.bottom-48)+"px"
    }
  }
  if(n.body&&!s.root&&innerWidth>720){
    const card=s.button.closest("[data-composer-card]")?.getBoundingClientRect()
    if(card){
      el.style.left=Math.min(innerWidth-el.offsetWidth-12,Math.max(12,card.left))+"px"
      el.style.top="auto"
      el.style.bottom=Math.max(12,innerHeight-card.top+8)+"px"
      el.style.maxHeight=Math.max(240,card.top-20)+"px"
      if(card.top<270)el.style.bottom="20px"
    }
  }
  el.append(node("div","dfa-path",labelOf(n)+" · "+n.file+" · "+n.loc))
  if(n.kind==="cells"&&n.headers){
    const label=node("label","dfa-muted")
    const box=node("input")
    box.type="checkbox";box.checked=!!n.includeHeaders
    box.onchange=()=>{n.includeHeaders=box.checked;pending.set(n.id,n)}
    label.append(box," 带上首行、首列标题候选（请核对）")
    el.append(label,node("div","dfa-snippet",n.headers))
  }
  if(n.image){
    const img=node("img","dfa-image")
    img.alt="选中区域";img.src=n.image
    const label=node("label","dfa-muted"),box=node("input")
    box.type="checkbox";box.checked=!!n.withImage&&!n.missing
    n.withImage=box.checked
    box.onchange=()=>{n.withImage=box.checked;pending.set(n.id,n)}
    label.append(box," 同时附上这张截图（默认只引用位置和说明）")
    el.append(img,label)
  }else if(n.kind==="cells"){
    const cells=node("textarea","dfa-input")
    cells.placeholder="请粘贴选中范围的可见值，不要包含隐藏行或公式"
    cells.value=n.text
    cells.oninput=()=>{n.text=cells.value;pending.set(n.id,n)}
    const warning=cellWarning(n,true)
    if(warning)el.append(node("div","dfa-warn",warning))
    el.append(node("div","dfa-muted","已读取所选单元格。请核对显示格式，必要时可在下方修正。"),cells)
    if(n.formulas){
      const box=node("input");box.type="checkbox";box.checked=!!n.includeFormula
      box.onchange=()=>{n.includeFormula=box.checked;pending.set(n.id,n)}
      el.append(row(box,node("span","dfa-muted","附上公式 · 默认不加入")),node("pre","dfa-quote",n.formulas))
    }
  }else{
    el.append(node("blockquote","dfa-quote",n.text))
    if(n.parts?.[0]?.page)el.append(node("div","dfa-muted","请核对字序和页码。转换后的文字可能错位，可改用框选。"))
  }
  const input=node("textarea","dfa-input")
  input.value=n.comment
  input.placeholder="写下你的意见或想问的问题…"
  const count=node("span","dfa-muted")
  const updateCount=()=>{
    count.textContent=input.value.length+" 字符"
    count.className=input.value.length>6000?"dfa-warn":"dfa-muted"
  }
  updateCount()
  input.oninput=()=>{n.comment=input.value;pending.set(n.id,n);updateCount()}
  const submit=()=>{
    if(n.kind==="cells"&&(!n.text.trim()||n.text.length>6000))throw Error("请核对选中值，最多 6000 字符")
    if(["area","region"].includes(n.kind)&&!n.comment.trim())throw Error("请填写区域说明")
    return commit(s,n)
  }
  const quote=button(n.body?"更新批注":"引用到对话",submit,"dfa-primary")
  const actions=row(count,button("取消",()=>{pending.delete(n.id);dismiss()}),quote)
  if(n.body)actions.prepend(button("定位原文",()=>jump(s,n)))
  input.onkeydown=e=>{
    if(!e.isComposing&&e.key==="Enter"&&(e.metaKey||e.ctrlKey)){e.preventDefault();quote.click()}
  }
  el.onkeydown=e=>e.stopPropagation()
  el.append(input,actions,node("div","dfa-muted","⌘ / Ctrl + 回车"+(n.body?"更新批注":"引用到对话")+"　·　Esc 暂存输入"))
  input.focus()
}
async function preview(s){
  const el=panel(s,"引用预览"),{input}=s.live.current
  const warnings=node("div","dfa-warn")
  const list=node("div","dfa-list")
  const info=node("p","dfa-muted","当前输入框 · "+input.attachmentIds.length+" 个附件")
  warnings.setAttribute("aria-live","polite")
  el.append(info,warnings,list,button("返回编辑",dismiss))
  list.append(node("pre","dfa-quote dfa-full",input.draft||"输入框为空"))
  const files=s.ctx.conversation.resolveDraftAttachments?.(input.attachmentIds)||[]
  for(const file of files){
    if(file.kind==="image"){
      const image=node("img","dfa-image")
      image.src=file.previewUrl;image.alt=file.file.name
      list.append(image)
    }
    list.append(node("span","dfa-path",file.file.name))
  }
  refresh(s)
  for(const n of s.notes||[]){
    if(!el.isConnected)return
    if(n.kind==="cells"){
      const text=cellWarning(n)
      if(text)warnings.append(node("p","","#"+n.no+" · "+n.file.split("/").pop()+" · "+n.sheet+"　"+text))
    }
    if(n.withImage&&!n.ids?.some(id=>input.attachmentIds.includes(id)))
      warnings.append(node("p","","#"+n.no+" 未确认配图，请在输入框核对"))
    try{if(n.version)await check(s,n);else await resolveQuote(s,n)}
    catch{warnings.append(node("p","","#"+n.no+" 原件有变化或无法访问，请移除后重新选择"))}
  }
  if(input.draftRev!==s.live.current.input.draftRev)warnings.append(node("p","","输入内容已变化，请重新预览"))
}
// A read-only field supplies a caret even when the preview has no caret browsing.
// Convert the offsets back to a real preview range before creating any quote.
function keyboardText(s){
  const boxes=Array.from(s.body.querySelectorAll(
    "[data-document-markdown] :is(p,li,pre,tr,h1,h2,h3,h4,h5,h6),[data-pdf-preview] .textLayer"
  )).filter(b=>b.textContent.trim()&&!b.querySelector("p,li,pre,tr"))
  if(!boxes.length)throw Error("当前预览没有可选文字")
  const el=panel(s,"键盘选文")
  const pick=node("select","dfa-picker"),field=node("textarea","dfa-input")
  pick.size=Math.min(5,Math.max(2,boxes.length))
  field.readOnly=true
  field.setAttribute("aria-label","原文，只读")
  pick.setAttribute("aria-label","选择段落或页面")
  const clip=s.body.getBoundingClientRect()
  let initial=-1
  for(const [i,b] of boxes.entries()){
    const page=b.closest("[data-page-number]")?.dataset.pageNumber
    const option=node("option","",(page?"第 "+page+" 页":String(i+1))+" · "+b.textContent.slice(0,36))
    pick.append(option)
    if(initial<0&&b.getBoundingClientRect().bottom>clip.top)initial=i
  }
  pick.selectedIndex=Math.max(0,initial)
  const load=()=>{
    field.value=boxes[pick.selectedIndex].textContent
    field.setSelectionRange(0,0)
  }
  pick.onchange=load;load()
  const use=direct=>{
    const b=boxes[pick.selectedIndex],start=field.selectionStart,end=field.selectionEnd
    if(!s.body.contains(b)||field.value!==b.textContent)throw Error("预览已变化，请重新选择")
    if(start===end)throw Error("请先用 Shift 和方向键选中文字")
    const range=rangeIn(b,start,end)
    const picked=range&&captureText(s.body,range)
    if(!picked||picked.text!==field.value.slice(start,end))throw Error("请重新选择原文")
    const n=fresh(s,picked)
    return direct?commit(s,n):edit(s,n)
  }
  el.append(pick,node("p","dfa-muted","选择段落或页面，按 Tab 进入原文，用 Shift + 方向键选字。"),
    field,row(button("仅引用",()=>use(true)),button("写批注",()=>use(false),"dfa-primary")))
  pick.focus()
}
function home(s,tab=s.root?"all":"history") {
  const el=panel(s,"DeepNote · 文件批注")
  const nav=row()
  for(const [key,title] of [["history","对话文件"],["all","本次引用"],["preview","引用预览"]]){
    nav.append(button(title,()=>key==="preview"?preview(s):home(s,key),key===tab?"dfa-active":""))
  }
  el.append(nav)
  if(!s.root&&tab==="history")el.append(node("p","dfa-muted","本地文件请从右侧边栏的「工作区文件」打开，在预览中选中文字即可批注。"))
  if(s.body?.querySelector("[data-document-markdown],.textLayer"))el.append(row(
    button("键盘选文",()=>keyboardText(s)),node("span","dfa-muted","已有选区可按 Alt / Option + Enter")))
  if(s.body?.querySelector("[data-pdf-preview] [data-page-number] canvas"))el.append(row(button("框选区域",()=>frameMode(s)),node("span","dfa-muted","也可选中文字写批注")))
  if(s.body&&/\.html?$/i.test(s.file))el.append(row(button("选择网页元素",()=>htmlOutline(s)),button("网页区域批注",()=>htmlBox(s))))
  if(s.body&&/\.docx$/i.test(s.file))el.append(button("按 Word 原文批注",()=>originalWord(s)))
  if(s.body?.querySelector("[data-excel-preview]"))el.append(button("批注选中单元格",()=>cellNote(s),"dfa-primary"))
  const task=tab==="history"?historyFiles(s,el):notes(s,el)
  task.catch(err=>{if(el.isConnected)el.append(node("p","dfa-warn",err.message))})
}
async function notes(s,el){
  refresh(s)
  const list=node("div","dfa-list")
  el.append(list)
  for(const n of unfinished.get(s.key)?.values()||[]){
    list.append(row(button("继续编辑 · "+n.file+" · "+n.loc,async()=>{await check(s,n);edit(s,n)}),button("放弃输入",()=>{unfinished.get(s.key)?.delete(n.id);home(s,"all")})))
  }
  for(const n of s.notes||[]){
    const locate=async()=>n.version?n:resolveQuote(s,n)
    const card=node("article","dfa-card")
    card.append(node("strong","dfa-path","#"+n.no+"　"+n.file+" · "+n.loc),
      node("div","dfa-snippet",n.text),node("div","dfa-comment",n.comment),
      row(button("定位",async()=>jump(s,await locate())),button("编辑",async()=>{
        const item=await locate()
        edit(s,{...item,id:item.id||crypto.randomUUID()})
      })))
    list.append(card)
  }
  if(unfinished.get(s.key)?.size)el.append(button("清空未完成输入",()=>{if(confirm("仅清空本对话尚未确认的输入？已有引用和聊天记录将保留。")){unfinished.delete(s.key);home(s,"all")}}))
  if(!list.childElementCount)list.append(node("p","dfa-muted","还没有引用。选中文字后可直接引用或写批注。"))
}

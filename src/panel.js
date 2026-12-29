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
function dismiss(){popup?.el.remove();popup=null}
function notify(s,text){
  if(!s||!active(s))return
  for(const v of views) v.toast?.remove()
  const t=node("div","dfa-toast",text)
  t.role="status"
  document.body.append(t)
  s.toast=t
  setTimeout(()=>t.remove(),4200)
}
function panel(s,title){
  dismiss()
  const el=node("section","dfa-panel")
  el.role="dialog";el.setAttribute("aria-label",title)
  const close=button("×",dismiss,"dfa-close")
  close.setAttribute("aria-label","关闭")
  el.append(row(node("strong","dfa-title",title),close))
  document.body.append(el)
  popup={s,el}
  return el
}
function offer(s,n,r){
  dismiss()
  const el=row(button("仅引用",()=>commit(s,n)),button("写批注",()=>edit(s,n),"dfa-primary"))
  el.classList.add("dfa-offer")
  document.body.append(el)
  el.style.left=Math.max(8,Math.min(innerWidth-el.offsetWidth-10,r.left))+"px"
  el.style.top=(r.bottom+65<innerHeight?r.bottom+6:Math.max(8,r.top-54))+"px"
  popup={s,el,offer:true}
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
  input.oninput=()=>{n.comment=input.value;pending.set(n.id,n)}
  const submit=()=>{
    if(n.kind==="cells"&&(!n.text.trim()||n.text.length>6000))throw Error("请核对选中值，最多 6000 字符")
    if(["area","region"].includes(n.kind)&&!n.comment.trim())throw Error("请填写区域说明")
    return commit(s,n)
  }
  const quote=button(n.body?"更新批注":"引用到对话",submit,"dfa-primary")
  const actions=row(button("取消",()=>{pending.delete(n.id);dismiss()}),quote)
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
    if(n.withImage&&!n.ids?.some(id=>input.attachmentIds.includes(id)))
      warnings.append(node("p","","#"+n.no+" 未确认配图，请在输入框核对"))
    try{if(n.version)await check(s,n);else await resolveQuote(s,n)}
    catch{warnings.append(node("p","","#"+n.no+" 原件有变化或无法访问，请移除后重新选择"))}
  }
  if(input.draftRev!==s.live.current.input.draftRev)warnings.append(node("p","","输入内容已变化，请重新预览"))
}
function home(s,tab=s.root?"one":"files",dir=".") {
  const el=panel(s,"DeepNote · 文件批注")
  const nav=row()
  for(const [key,title] of [["files","工作目录"],["history","对话文件"],["all","本次引用"],["one","当前文件"],["preview","引用预览"]]){
    if(key==="one"&&!s.root)continue
    nav.append(button(title,()=>key==="preview"?preview(s):home(s,key),key===tab?"dfa-active":""))
  }
  el.append(nav)
  if(s.body?.querySelector("[data-pdf-preview] [data-page-number] canvas"))el.append(row(button("框选区域",()=>frameMode(s)),node("span","dfa-muted","也可选中文字写批注")))
  if(s.body&&/\.html?$/i.test(s.file))el.append(row(button("选择网页元素",()=>htmlOutline(s)),button("网页区域批注",()=>htmlBox(s))))
  if(s.body&&/\.docx$/i.test(s.file))el.append(button("按 Word 原文批注",()=>originalWord(s)))
  if(s.body?.querySelector("[data-excel-preview]"))el.append(button("批注选中单元格",()=>cellNote(s),"dfa-primary"))
  const task=tab==="history"?historyFiles(s,el):tab==="files"?files(s,el,dir):notes(s,el,tab==="one")
  task.catch(err=>{if(el.isConnected)el.append(node("p","dfa-warn",err.message))})
}
async function files(s,el,dir) {
  const res=await s.ctx.remote.workspaceFiles.list(s.id,locationOf(s,dir))
  if(!el.isConnected)return
  guard(s)
  if(!res.ok)throw Error("无法读取当前目录")
  const search=node("input","dfa-search")
  search.placeholder="查找文件或路径，回车搜索整个工作目录"
  el.append(search)
  if(dir!==".")el.append(button("←  "+dir,()=>home(s,"files",dir.split("/").slice(0,-1).join("/")||".")))
  const list=node("div","dfa-list")
  el.append(list)
  function addPath(path,folder,display){
    const ok=folder||types.test(path)
    const b=button((folder?"▸　":"")+display+(ok?"":"　暂不支持"),async()=>{
      guard(s)
      if(folder)return home(s,"files",path)
      await version(s,path)
      if(!el.isConnected)return
      s.ctx.sidebarRight.openResource(registerFile(s,{file:path,origin:"workspace",turn:undefined,upload:undefined},path))
      dismiss()
    },"dfa-file")
    b.disabled=!ok;b.title=path
    list.append(b)
  }
  for(const f of res.value.entries){
    if(!f.name||f.name.startsWith(".")||/[\\/]/.test(f.name))continue
    const path=(dir==="."?"":dir+"/")+f.name
    addPath(path,f.type==="directory",f.name)
  }
  const initial=Array.from(list.children)
  let epoch=0
  search.oninput=()=>{
    epoch++
    list.replaceChildren(...initial)
    for(const b of initial)b.hidden=!b.title.toLowerCase().includes(search.value.toLowerCase())
  }
  search.onkeydown=async e=>{
    e.stopPropagation()
    if(e.key!=="Enter"||e.isComposing||!search.value.trim())return
    e.preventDefault()
    const request=++epoch
    list.replaceChildren(node("p","dfa-muted","正在查找…"))
    const result=await s.ctx.remote.workspaceFiles.search(s.id,locationOf(s,'.'),{query:search.value.trim(),excludedPaths:[],includeHidden:false,respectGitignore:true},s.controller.signal)
    if(!el.isConnected||request!==epoch||!active(s))return
    list.replaceChildren()
    if(!result.ok){list.append(node("p","dfa-warn","暂时无法搜索，请从目录打开"));return}
    for(const f of result.value.matches)if(relative(s.cwd,f.path)===f.path)addPath(f.path,f.type==="directory",f.path)
    if(!list.children.length)list.append(node("p","dfa-muted","没有找到匹配项"))
    if(result.value.incomplete||result.value.truncated)list.append(node("p","dfa-warn","还有结果未显示"))
  }
  if(res.value.truncated)el.append(node("p","dfa-warn","还有结果未显示"))
  el.append(node("p","dfa-muted","打开文件后，在右侧选中文字。表格和框选入口在预览上方的「批注」里。"))
}

async function notes(s,el,one){
  refresh(s)
  const list=node("div","dfa-list")
  el.append(list)
  for(const n of unfinished.get(s.key)?.values()||[]){
    if(one&&!sameFile(n,s))continue
    list.append(row(button("继续编辑 · "+n.file+" · "+n.loc,async()=>{await check(s,n);edit(s,n)}),button("放弃输入",()=>{unfinished.get(s.key)?.delete(n.id);home(s,one?"one":"all")})))
  }
  for(const n of s.notes||[]){
    if(one&&!sameFile(n,s))continue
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
  if(unfinished.get(s.key)?.size)el.append(button("清空未完成输入",()=>{if(confirm("仅清空本对话尚未确认的输入？已有引用和聊天记录将保留。")){unfinished.delete(s.key);home(s,one?"one":"all")}}))
  if(!list.childElementCount)list.append(node("p","dfa-muted","还没有引用。选中文字后可直接引用或写批注。"))
}

const opened=new Map()
const types=/\.(md|markdown|docx|pdf|pptx|xlsx|html?)$/i
function sameFile(n,s){return n.file===s.file&&(n.upload||"")===(s.upload||"")}
async function lookup(s,key){
  if(!active(s))throw Error("对话已切换")
  const r=await s.ctx.remote.annotationFiles.resolve(s.id,key,s.controller.signal)
  if(!active(s)||!r.ok)throw Error("未能读取本对话文件，请重新打开会话")
  const data=JSON.parse(r.value)
  if(data.error)throw Error(data.error)
  return data
}
function locationOf(s,file){
  return {path:workspacePath(s.cwd,file)}
}
function registerFile(s,source,path){
  const url=resource(s.id,source.upload?path:locationOf(s,path).path)
  opened.set(url,source)
  for(const v of views)if(v.key===s.key&&v.url===url){
    Object.assign(v,source)
    v.schedule?.()
  }
  return url
}
async function openSource(s,item){
  guard(s)
  const current=popup
  let path,source
  if(item.kind==="upload"){
    const verified=await lookup(s,item.key)
    if(verified.name!==item.name)throw Error("附件记录已变化，请重新打开")
    path=verified.path
    const stat=await s.ctx.remote.workspaceFiles.stat(s.id,{path})
    if(!stat.ok||!samePath(stat.value.absolutePath,path))throw Error("宿主无法读取附件，请重新提供原文件")
    source={file:item.name,origin:"upload",message:verified.message,slot:verified.slot,upload:item.key}
  }else{
    path=item.name
    await version(s,path)
    source={file:path,origin:"delivery",turn:item.turn}
  }
  guard(s)
  if(current!==popup)return
  s.ctx.sidebarRight.openResource(registerFile(s,source,path))
  dismiss()
}
async function historyFiles(s,el){
  const {items,truncated}=await lookup(s,"list")
  if(!el.isConnected)return
  const list=node("div","dfa-list")
  el.append(list)
  for(const [kind,title] of [["upload","我上传的"],["delivery","AI 交付"]]){
    const group=items.filter(f=>f.kind===kind).reverse()
    list.append(node("strong","dfa-path",title+" · "+group.length))
    if(!group.length)list.append(node("p","dfa-muted","本对话暂无已确认的"+(kind==="upload"?"附件":"交付文件")))
    for(const f of group){
      const source=kind==="upload"?"消息 "+f.message+" · 附件 "+(f.slot+1):"第 "+f.turn+" 轮"
      const b=button(f.name+"　"+source,()=>openSource(s,f),"dfa-file")
      if(!types.test(f.name)||f.size>32*1024*1024){b.disabled=true;b.textContent+=" · 格式或大小不支持"}
      list.append(b)
    }
  }
  if(truncated)el.append(node("p","dfa-warn","仅列出最近 500 个文件"))
  el.append(node("p","dfa-muted","只显示已提交的文件附件和明确交付的工作目录文件。未提交的草稿附件不在这里。"))
}
function linkHistory(s){
  document.addEventListener("click",async e=>{
    const card=e.target.closest?.("[data-message-attachments] > span[title]")
    const parent=card?.closest('[data-chat-node-key][data-chat-flow-kind="user"]')
    if(!parent||!active(s)||[...views].filter(v=>!v.root&&active(v)).length!==1)return
    const msg=parent.dataset.chatNodeKey
    const slot=[...card.parentElement.querySelectorAll(":scope > span[title]")].indexOf(card)
    try{
      const {items}=await lookup(s,"list")
      const item=items.find(i=>i.kind==="upload"&&"13:input-message"+i.messageId===msg&&i.slot===slot&&i.name===card.title)
      if(!item)throw Error("无法核对附件，请从「文件批注 → 对话文件」打开")
      if(!card.isConnected||parent.dataset.chatNodeKey!==msg)return
      await openSource(s,item)
    }catch(err){notify(s,err.message)}
  },{signal:s.controller.signal})
}
async function restoreSource(s,path){
  let match
  const {items}=await lookup(s,"list")
  for(const f of items.filter(f=>f.kind==="upload"&&absoluteFile(path)?.endsWith("/"+f.name))){
    const v=await lookup(s,f.key)
    if(samePath(v.path,path)){
      if(match)throw Error("同一文件被多次上传，请从对话文件指定消息")
      match={file:v.name,origin:"upload",slot:v.slot,message:v.message,upload:v.key}
    }
  }
  if(!match)throw Error("当前对话未授权该文件")
  Object.assign(s,match)
}

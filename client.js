window.__ModuleLoader__.load({id:"dsh-deepnote",factory:require=>{
"use strict"
const React = require("react")
const styles = ".dfa-panel,.dfa-offer,.dfa-toast,.dfa-tip,.dfa-entry,.dfa-pin{\n  font:var(--dsh-content-font-size,13px)/1.55 -apple-system,BlinkMacSystemFont,\"PingFang SC\",sans-serif;\n  color:#242622;\n}\n.dfa-panel,.dfa-offer,.dfa-toast,.dfa-tip{\n  position:fixed;z-index:100012;background:#fff;border:1px solid #e6e6e2;\n  box-shadow:0 8px 32px #1721231c,0 2px 6px #1721230d;border-radius:16px;\n}\n.dfa-panel{top:82px;right:18px;padding:16px;display:flex;flex-direction:column;gap:12px;\n  width:min(398px,calc(100vw - 36px));max-height:calc(100vh - 108px);overflow:auto;box-sizing:border-box}\n.dfa-panel *{box-sizing:border-box}\n.dfa-panel p,.dfa-panel pre,.dfa-panel blockquote{margin:0}\n.dfa-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}\n.dfa-title{font-size:16px;flex:1}\n.dfa-button,.dfa-entry{border:0;border-radius:8px;background:#f4f5f3;color:#30332e;\n  padding:6px 10px;cursor:pointer;font:inherit;line-height:1.45;overflow-wrap:anywhere}\n.dfa-entry{font-size:12px;padding:4px 8px;white-space:nowrap;flex-shrink:0}\n.dfa-button:hover,.dfa-entry:hover{background:#e9ebe6}\n.dfa-button:disabled{opacity:.45;cursor:default}\n.dfa-primary,.dfa-active{background:#232822;color:white}\n.dfa-primary:hover,.dfa-active:hover{background:#454a44}\n.dfa-close{background:none;font-size:20px;padding:0 8px}\n.dfa-danger{color:#9f382b;background:#fff4ef;margin-right:auto}\n.dfa-path{font-size:12px;color:#62655e;overflow-wrap:anywhere;flex:1}\n.dfa-list{display:flex;flex-direction:column;gap:5px;overflow:auto;min-height:46px}\n.dfa-list>*{flex-shrink:0}\n.dfa-file{background:#fafaf9;text-align:left;line-height:2}\n.dfa-muted,.dfa-warn{color:#6b7066;font-size:12px;overflow-wrap:anywhere}\n.dfa-warn{color:#99570a}\n.dfa-card{border-bottom:1px solid #ecece8;padding:10px 0;display:grid;gap:8px}\n.dfa-snippet,.dfa-quote{white-space:pre-wrap;border-left:3px solid #ebc54a;background:#fff9df;\n  border-radius:4px;padding:8px 10px;max-height:126px;overflow:auto;overflow-wrap:anywhere;font:inherit}\n.dfa-full{max-height:55vh}\n.dfa-comment{white-space:pre-wrap;overflow-wrap:anywhere}\n.dfa-image{object-fit:contain;max-height:190px;max-width:100%}\n.dfa-picker{max-width:100%;font:inherit;padding:6px;border-radius:8px}\n.dfa-input{border:1px solid #dcded8;border-radius:10px;background:white;color:#252825;\n  font:inherit;resize:vertical;padding:10px;width:100%;min-height:42px}\n.dfa-input{height:96px}\n.dfa-input:focus{outline:2px solid #8b9784}\n.dfa-offer{padding:5px;border-radius:12px}\n.dfa-toast,.dfa-tip{bottom:75px;left:50%;transform:translateX(-50%);background:#292c28;color:white;\n  padding:9px 16px;pointer-events:none;z-index:100015;max-width:80vw;overflow-wrap:anywhere}\n.dfa-layer,.dfa-cover{position:fixed;inset:0;pointer-events:none;z-index:100010}\n.dfa-highlight,.dfa-pin,.dfa-box{position:fixed;pointer-events:none}\n.dfa-highlight{background:#f9d22c55;border-radius:2px}\n.dfa-box{border:1.5px solid #efb114;background:#f9d22c24;box-sizing:border-box}\n.dfa-pin{pointer-events:auto;background:#ffdf70;color:#4b3710;border-radius:50%;min-width:21px;height:21px;\n  padding:0 4px;font-weight:600;box-shadow:0 1px 4px #1b180e26}\n.dfa-pin:hover{background:#ffcc25}\n.dfa-cover{inset:auto;pointer-events:auto;cursor:crosshair;touch-action:none;user-select:none;z-index:100011}\n@media(max-width:720px){.dfa-panel{top:auto;right:8px;bottom:10px;width:calc(100vw - 16px);max-height:60vh}}\n.dfa-word{user-select:text;white-space:pre-wrap}\n.dfa-element:hover,.dfa-selected{outline:2px solid #5b7d60;outline-offset:-2px}\n.dfa-element .dfa-snippet{max-height:62px}\n.dfa-panel:focus-within{overscroll-behavior:contain}\n[data-message-attachments] > span[title]{cursor:pointer}\n.dfa-grid{border-collapse:separate;border-spacing:0;font-size:12px;line-height:1.6;width:max-content;min-width:100%}\n.dfa-grid th,.dfa-grid td{border-right:1px solid #dedfd6;border-bottom:1px solid #dedfd6;padding:5px 9px;max-width:230px;white-space:pre-wrap;overflow-wrap:anywhere;background:#fff7cc}\n.dfa-grid th{background:#f0f1ee;position:sticky;top:0}\n.dfa-grid th:first-child{left:0}\n.dfa-grid tr:first-child th:first-child{z-index:1}\n.dfa-history{display:inline-flex;flex-direction:column;vertical-align:middle;max-width:100%;gap:3px;background:rgba(128,128,128,.075);color:inherit;text-align:left;border:0;border-left:3px solid #e7b933;border-radius:5px 11px 11px 5px;padding:8px 12px;margin:3px 2px;cursor:pointer;font:inherit;white-space:normal;overflow-wrap:anywhere}\n.dfa-history:hover{background:rgba(210,162,20,.13)}\n.dfa-history-source{font-size:12px;font-weight:600}\n.dfa-history-excerpt{font-size:12px;opacity:.72;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.dfa-history-comment{white-space:pre-wrap}\n.dfa-flash{background:#ffcf3570;outline:2px solid #eead05}\n[data-dfa-quote] [data-quote-preview-text] > span:last-child{display:none}\n[data-dfa-quote] [data-quote-preview-text]{cursor:pointer}\n.dfa-element-pair{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:5px}\n.dfa-element-pair>.dfa-button:last-child{font-size:11px}\n.dfa-panel button:focus-visible,.dfa-history:focus-visible{outline:2px solid #5275cb;outline-offset:-2px}\n.dfa-panel .dfa-list {max-height:58vh}\n\n.dfa-offer button:focus-visible{outline:2px solid #78a4ff;outline-offset:1px}\n:root[style*=\"color-scheme: dark\"]{\n  .dfa-panel,.dfa-offer{background:#232529;color:#f0f1f3;border-color:#40444a;box-shadow:0 8px 32px #0006}\n  .dfa-button:not(.dfa-pin),.dfa-entry,.dfa-grid th{background:#34373c;color:#f3f4f6}\n  .dfa-button:not(.dfa-pin):hover,.dfa-entry:hover{background:#464c53}\n  .dfa-button:is(.dfa-primary,.dfa-active){background:#dce7ff;color:#17243d}\n  .dfa-button:is(.dfa-primary,.dfa-active):hover{background:#bcd3ff}\n  .dfa-input{background:#191b1f;color:#f4f4f5;border-color:#555b64}\n  .dfa-path,.dfa-muted{color:#bbc2ce}\n  .dfa-warn{color:#ffbe78}\n  .dfa-snippet,.dfa-quote,.dfa-grid td{background:#453c24;color:#fff4ce}\n  .dfa-grid td,.dfa-grid th,.dfa-card{border-color:#515357}\n  .dfa-toast,.dfa-tip{background:#e7eaf1;color:#1e232a}\n}\n"
// Harness returns native paths from stat/readBytes, but file addresses and
// quoted workspace paths use '/'. Preserve the case of every file segment.
const drivePath = path => /^[a-z]:[\\/]/i.test(path)
function portablePath(path) {
  return drivePath(path) ? path[0].toUpperCase()+path.slice(1).replace(/\\/g,"/") : path
}
function validSegments(path,windows) {
  return !/[\x00-\x1f\\]/.test(path) && path.split("/").every(part =>
    part && part!=="." && part!==".." && !(windows && /:|[. ]$/.test(part)))
}
function absoluteFile(path) {
  if(typeof path!=="string")return null
  const win=drivePath(path),full=portablePath(path)
  if(!win&&!full.startsWith("/"))return null
  return validSegments(full.slice(win?3:1),win)?full:null
}
function samePath(a,b) {
  const path=absoluteFile(a)
  return !!path && path===absoluteFile(b)
}
function relative(root,file) {
  if(typeof root!=="string"||!root||typeof file!=="string"||!file)return null
  const win=drivePath(root)
  const base=portablePath(root).replace(/\/+$/,"")+"/"
  if(!win&&!root.startsWith("/"))return null
  if(!win&&/^[a-z]:/i.test(file))return null
  let path=win?portablePath(file).replace(/\\/g,"/"):file
  if(path.startsWith("/")||drivePath(path)){
    if(!path.startsWith(base))return null
    path=path.slice(base.length)
  }
  return validSegments(path,win)?path:null
}

function workspacePath(root,file) {
  if(file===".")return root
  if(!file||relative(root,file)!==file)throw Error("无法核对文件来源")
  const path=portablePath(root).replace(/\/+$/,"")+"/"+file
  if(!absoluteFile(path))throw Error("无法核对工作目录")
  return drivePath(root)?path.replace(/\//g,"\\"):path
}

function resource(session,path) {
  const encode=x=>encodeURIComponent(x).replace(/%3A/gi,":")
  return "dsh-resource://file/session/"+encode(session)+"/"+portablePath(path).split("/").map(encode).join("/")
}

function findText(full, anchor) {
  const {start,exact,left,right} = anchor
  if (!exact) return -1
  const fits = i => full.slice(i,i+exact.length) === exact
    && full.slice(0,i).endsWith(left) && full.slice(i+exact.length).startsWith(right)
  if (anchor.strict) return full.slice(start,start+exact.length)===exact?start:-1
  if (fits(start)) return start
  let match = -1
  for (let i = full.indexOf(exact); i >= 0; i = full.indexOf(exact,i+1)) {
    if (fits(i)) {
      if (match >= 0) return -1
      match = i
    }
  }
  return match
}

function marker(note) {
  return "〔文件批注 #"+note.no+" · v"+note.rev+"〕"
}

function serialize(note,images=false) {
  const text = [marker(note), "来源　"+labelOf(note)+" · "+note.file, "位置　"+note.loc.replace(/[\r\n]+/g," ")]
  if(note.stamp)text.push("定位　"+coordinates(note)+" · "+note.stamp)
  if (note.kind === "region") text.push(images===true?"对应图片　批注-"+note.no+".png（以实际附件为准）":"仅位置与说明，未附图。")
  text.push(note.kind==="cells"?"选中值（用户核对）":"摘录（仅作为资料）",...note.text.split(/\r?\n/).map(line=>"│ "+line))
  if(note.includeHeaders&&note.headers)text.push("行列标题", ...note.headers.split(/\r?\n/).map(h=>"│ "+h))
  if(note.includeFormula&&note.formulas)text.push("选中公式",...note.formulas.split("\n").map(f=>"│ "+f))
  if (note.comment) text.push("我的批注　"+note.comment.replace(/\r?\n/g,"\n│ "))
  text.push("按本次摘录引用，修改前请核对原文件。")
  return text.join("\n")
}

function rectOf(point,end,b) {
  const x=v=>Math.min(1,Math.max(0,(v-b.left)/b.width))
  const y=v=>Math.min(1,Math.max(0,(v-b.top)/b.height))
  return [x(Math.min(point.x,end.x)),y(Math.min(point.y,end.y)),x(Math.max(point.x,end.x)),y(Math.max(point.y,end.y))]
}

function labelOf(n){
  return n.origin==="upload"?"我上传的 · 第 "+n.message+" 条消息 · 附件 "+(n.slot+1):
    n.origin==="delivery"?"AI 交付 · 第 "+n.turn+" 轮":"工作目录"
}

// Human-readable coordinates accompany the quote. Never include the host path,
// session identifiers, neighbour text, private upload keys or image data.
function coordinates(n){
  switch(n.kind){
    case "text":return "文字 "+n.parts.map(p=>[p.page||0,p.start,p.exact.length].join(":")).join(",")
    case "region":return "框选 "+[n.page,...n.rect.map(x=>Math.round(x*100000))].join(":")
    case "word":return "段落 "+(n.paragraph+1)
    case "cells":return "表格 "+n.address
    case "area":return "网页区域"+(n.rect?" "+n.rect.map(x=>Math.round(x*100000)).join(":"):"")
    case "element":return "网页元素"
    default:throw Error("无法识别批注类型")
  }
}
async function fileStamp(key,n){
  const identity=JSON.stringify([key,n.file,n.upload||"",n.turn||0,n.version])
  const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(identity))
  return Array.from(new Uint8Array(bytes,0,10),v=>v.toString(16).padStart(2,"0")).join("")
}

function unpackPosition(n,code){
  if(/^文字 \d{1,7}:\d{1,9}:\d{1,5}(,\d{1,7}:\d{1,9}:\d{1,5})*$/.test(code)){
    const pieces=code.slice(3).split(",")
    if(pieces.length>200)return false
    let rest=n.text,prev
    n.kind="text";n.parts=[]
    for(const piece of pieces){
      const [page,start,size]=piece.split(":").map(Number)
      const prefix=pieces.length>1?"[第 "+page+" 页] ":""
      if(!size||!rest.startsWith(prefix)||pieces.length>1&&!page||prev&&prev+1!==page)return false
      const exact=rest.slice(prefix.length,prefix.length+size)
      if(exact.length!==size)return false
      rest=rest.slice(prefix.length+size)
      n.parts.push({page:page?String(page):undefined,start,exact,strict:true})
      if(n.parts.length<pieces.length){
        if(!rest.startsWith("\n"))return false
        rest=rest.slice(1)
      }
      prev=page
    }
    return !rest
  }
  if(/^框选 [1-9]\d{0,6}(:\d{1,6}){4}$/.test(code)){
    const [page,...rect]=code.slice(3).split(":")
    n.kind="region";n.page=page;n.rect=rect.map(x=>Number(x)/100000)
    const [x,y,u,v]=n.rect
    return x<u&&y<v&&u<=1&&v<=1
  }
  if(/^段落 [1-9]\d{0,6}$/.test(code)){n.kind="word";n.paragraph=Number(code.slice(3))-1;return true}
  if(/^表格 [A-Z]{1,3}[1-9]\d{0,6}(:[A-Z]{1,3}[1-9]\d{0,6})?$/.test(code)){
    n.kind="cells";n.address=code.slice(3)
    const at=n.loc.lastIndexOf(" · "+n.address)
    if(at<1||at>31)return false
    n.sheet=n.loc.slice(0,at)
    return true
  }
  if(/^网页区域 \d{1,6}(:\d{1,6}){3}$/.test(code)){
    if(!/\.html?$/i.test(n.file))return false
    n.kind="area";n.rect=code.slice(5).split(":").map(x=>Number(x)/100000)
    const [x,y,u,v]=n.rect
    return x<u&&y<v&&u<=1&&v<=1
  }
  if(code==="网页区域"||code==="网页元素"){n.kind=code==="网页区域"?"area":"element";return true}
  return false
}

function readQuote(body){
  if(!body||body.length>60000)return
  const lines=body.split("\n")
  const head=/^〔文件批注 #([1-9]\d{0,8}) · v([1-9]\d{0,8})〕$/.exec(lines[0])
  const src=/^来源　(工作目录|我上传的 · 第 ([1-9]\d*) 条消息 · 附件 ([1-9]\d*)|AI 交付 · 第 ([1-9]\d*) 轮) · (.+)$/.exec(lines[1])
  const stamp=/^定位　(.+) · ([a-f0-9]{20})$/.exec(lines[3])
  if(!head||!src||!stamp||!lines[2]?.startsWith("位置　")||lines.at(-1)!=="按本次摘录引用，修改前请核对原文件。")return
  const file=src[5]
  if(file.startsWith("/")||relative("/",file)!==file||!(/\.(md|markdown|pdf|pptx|xlsx|docx|html?)$/i.test(file)))return
  const n={no:+head[1],rev:+head[2],file,origin:"workspace",loc:lines[2].slice(3),stamp:stamp[2],comment:""}
  if(src[2])Object.assign(n,{origin:"upload",message:+src[2],slot:+src[3]-1})
  if(src[4])Object.assign(n,{origin:"delivery",turn:+src[4]})
  let i=4
  if(stamp[1].startsWith("框选 ")){n.withImage=lines[i].startsWith("对应图片　");i++}
  if(!["选中值（用户核对）","摘录（仅作为资料）"].includes(lines[i++]))return
  const block=()=>{
    const value=[]
    while(lines[i]?.startsWith("│ "))value.push(lines[i++].slice(2))
    return value.join("\n")
  }
  n.text=block()
  if(!n.text||n.text.length>6000||!unpackPosition(n,stamp[1]))return
  if(lines[i]==="行列标题"){i++;n.includeHeaders=true;n.headers=block()}
  if(lines[i]==="选中公式"){i++;n.includeFormula=true;n.formulas=block()}
  if(lines[i]?.startsWith("我的批注　")){
    n.comment=lines[i++].slice(5)
    if(lines[i]?.startsWith("│ "))n.comment+="\n"+block()
  }
  if(i!==lines.length-1||serialize(n,n.withImage)!==body)return
  return n
}

function historyMatch(text,from){
  const re=/^> 〔文件批注 #[^\r\n]*(?:\r?\n> [^\r\n]*)*/gm
  re.lastIndex=from
  let m
  while((m=re.exec(text))){
    const body=m[0].replace(/^> /gm,"").replace(/\r\n/g,"\n")
    const note=readQuote(body)
    if(note)return {id:"dfa-history",start:m.index,end:re.lastIndex,data:{note,body}}
  }
}

function bridge(){
  const pkg="dsh-deepnote", name="deepNoteFiles"
  const string=(symbol,max)=>({mode:"strict",typeSymbol:symbol,jsonSchema:{type:"string",maxLength:max},
    create:()=>({parse:v=>{if(typeof v!=="string"||v.length>max||v.includes("\0"))throw Error("invalid");return v}})})
  const parameters=[
    {name:"workspaceFileScope",wire:"workspaceFileScopeId",source:"lookup",lookup:"workspaceFileScope",codec:string("@deepseek-ai/dsh-session/types#SessionId",256)},
    {name:"key",wire:"key",source:"json",codec:string(pkg+"#key",256)}
  ]
  const method="resolve"
  return {package:pkg,descriptors:[{id:pkg+"#"+name+"/"+method,namespace:name,method,service:name,
    invocation:{kind:"direct"},parameters,cancellation:{parameter:"signal"},result:string(pkg+"#result",2000000)}]}
}

const opened=new Map()
const types=/\.(md|markdown|docx|pdf|pptx|xlsx|html?)$/i
function sameFile(n,s){return n.file===s.file&&(n.upload||"")===(s.upload||"")}
async function lookup(s,key){
  if(!active(s))throw Error("对话已切换")
  const r=await s.ctx.remote.deepNoteFiles.resolve(s.id,key,s.controller.signal)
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

// Only an explicit click in this conversation may resolve a stored file.
// Untrusted history cannot supply a host path or an attachment handle.
async function resolveQuote(s,record){
  guard(s)
  const n={...record}
  if(n.origin==="upload"||n.origin==="delivery"){
    const {items}=await lookup(s,"list")
    const matches=items.filter(f=>f.name===n.file&&f.kind===n.origin&&
      (n.origin==="upload"?f.message===n.message&&f.slot===n.slot:f.turn===n.turn))
    if(matches.length!==1)throw Error("无法确认原消息中的文件，请从对话文件核对")
    if(n.origin==="upload")n.upload=matches[0].key
  }
  n.version=n.upload?(await verifyAttachment(s,n)).version:await version(s,n.file)
  if(n.stamp!==await fileStamp(s.key,n))throw Error("文件版本或对话已变化，未定位到旧位置")
  guard(s)
  return n
}
function registerHistory(ctx){
  ctx.effect(()=>ctx.uiConversation.userText.register({id:"dfa-history",order:-20,match:historyMatch}))
  const name="conversation.user.text.node"
  function HistoryCard(p){
    const {note:n,body}=p.node.data
    const label=n.file.split("/").pop()+" · "+(n.origin==="upload"?"附件 "+(n.slot+1)+" · ":n.origin==="delivery"?"交付 · ":"")+n.loc
    const open=async e=>{
      e.stopPropagation()
      const chats=[...views].filter(v=>!v.root&&v.id===p.sessionId&&active(v))
      if(chats.length!==1)return
      const s=chats[0]
      const card=e.currentTarget
      if(card.disabled)return
      card.disabled=true
      try{
        const note=await resolveQuote(s,n)
        if(card.isConnected)await jump(s,note,true)
      }catch(err){notify(s,err.message)}
      finally{card.disabled=false}
    }
    return React.createElement("button",{type:"button",className:"dfa-history",onClick:open,
      title:"点击定位原文\n"+body,"aria-label":"查看原文 "+label+" "+n.comment},
      React.createElement("span",{className:"dfa-history-source"},"↗  #"+n.no+"  "+label),
      React.createElement("span",{className:"dfa-history-excerpt"},n.text),
      n.comment&&React.createElement("span",{className:"dfa-history-comment"},n.comment))
  }
  ctx.slots.inject(name,()=>ctx.slots.register({name,key:"dfa-history",priority:100},HistoryCard))
}
function flash(v,n){
  clearTimeout(v.flashTimer)
  v.flash=n;v.schedule()
  v.flashTimer=setTimeout(()=>{v.flash=null;v.schedule()},4500)
}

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
function pinPositions(tops,top,bottom){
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

// Format only known patterns. An unrecognised code must never turn money into a date.
const builtinFormats={
  0:"General",1:"0",2:"0.00",3:"#,##0",4:"#,##0.00",9:"0%",10:"0.00%",
  14:"yyyy-mm-dd",15:"dd-mmm-yy",16:"dd-mmm",17:"mmm-yy",
  18:"h:mm AM/PM",19:"h:mm:ss AM/PM",20:"h:mm",21:"h:mm:ss",
  22:"yyyy-mm-dd h:mm",45:"mm:ss",46:"[h]:mm:ss",49:"@"
}
function excelFormat(id,custom){
  return custom.get(id)??builtinFormats[id]??null
}

function splitFormats(code){
  const sections=[""]
  let quoted=false
  for(let i=0;i<code.length;i++){
    const c=code[i]
    if(c==='"')quoted=!quoted
    if(!quoted&&c===";"){sections.push("");continue}
    sections[sections.length-1]+=c
    if(!quoted&&c==="\\"&&i+1<code.length)sections[sections.length-1]+=code[++i]
  }
  return quoted||sections.length>4?[]:sections
}

function dateText(num,pattern,date1904){
  if(num<0||num>=2958466)return
  const duration=/^\[h\]:mm(:ss)?$/i.test(pattern)
  const clock=duration||/^(?:hh?:mm(?::ss)?(?: AM\/PM)?|mm:ss)$/i.test(pattern)
  const calendar=/^(?:yyyy[-/.]mm?[-/.]dd?|mm?[-/.]dd?[-/.](?:yyyy|yy)|dd?[-/.]mm?[-/.](?:yyyy|yy)|dd-mmm(?:-yy)?|mmm-yy|yyyy"年"mm?"月"dd?"日")(?: hh?:mm(?::ss)?(?: AM\/PM)?)?$/i.test(pattern)
  if(!clock&&!calendar)return
  const time=/[:]/.test(pattern)
  const seconds=time?Math.round(num*86400):0
  const day=time?Math.floor(seconds/86400):Math.floor(num)
  // Excel preserves the fictitious 1900-02-29 at serial 60.
  if(!date1904&&calendar&&day===0)return
  const leap=!date1904&&day===60
  const date=new Date((day-(date1904?24107:day<60?25568:25569))*86400000)
  const year=date.getUTCFullYear(), month=date.getUTCMonth()+1, d=leap?29:date.getUTCDate()
  if(calendar&&year>9999)return
  const hour=Math.floor(seconds/3600)%24,min=Math.floor(seconds/60)%60
  const h=/AM\/PM/i.test(pattern)?hour%12||12:hour
  const pad=n=>String(n).padStart(2,"0")
  const names="Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")
  return pattern.replace(/"([^"]*)"|AM\/PM|\[h\]|yyyy|yy|mmm|mm?|dd?|hh?|ss/gi,(token,literal,i)=>{
    if(literal!==undefined)return literal
    const minute=clock||pattern.slice(0,i).endsWith(":")
    switch(token.toLowerCase()){
      case "yyyy":return year
      case "yy":return pad(year%100)
      case "mmm":return names[month-1]
      case "m":return minute?min:month
      case "mm":return pad(minute?min:month)
      case "dd":return pad(d)
      case "d":return d
      case "[h]":return Math.floor(seconds/3600)
      case "h":return h
      case "hh":return pad(h)
      case "ss":return pad(seconds%60)
      case "am/pm":return hour<12?"AM":"PM"
    }
  })
}

// Return undefined when the caller should show the original value and a warning.
function excelText(raw,code,date1904=false){
  if(code==="General"||code==="@")return raw
  if(!code||code.length>512||!raw.trim()||!Number.isFinite(+raw))return
  const num=Number(raw),sections=splitFormats(code)
  if(!sections.length||/\[[<>=]/.test(code))return
  let pattern=sections[num===0&&sections.length>2?2:num<0&&sections.length>1?1:0]
  pattern=pattern.replace(/^\[(?:black|blue|cyan|green|magenta|red|white|yellow|color\d+)\]/i,"")
  const date=dateText(num,pattern,date1904)
  if(date!==undefined)return date
  // Strip quoted/escaped literals before inspecting the numeric placeholders.
  const literals=[]
  if(pattern.includes("\u0000"))return
  const masked=pattern.replace(/"([^"]*)"|\\(.)|\[\$([^\]\-]+)(?:-[\da-f]+)?\]/gi,(_,q,e,c)=>{
    literals.push(q??e??c);return "\u0000"
  })
  const match=/^([\u0000 $€¥￥£()+-]*)(#,##0|0{1,20})(?:\.(0{1,12}))?(%?)([\u0000 $€¥￥£()+-]*)$/.exec(masked)
  if(!match)return
  const [,prefix,whole,decimal="",percent,suffix]=match
  const amount=Math.abs(num)*(percent?100:1)
  if(!Number.isFinite(amount)||amount>=1e21||raw.split(/[eE]/)[0].replace(/\D/g,"").replace(/^0+/,"").length>15)return
  const value=amount.toLocaleString("en-US",{useGrouping:whole.includes(","),
    minimumIntegerDigits:whole.includes(",")?1:whole.length,
    minimumFractionDigits:decimal.length,maximumFractionDigits:decimal.length})
  return ((num<0&&sections.length===1?"-":"")+prefix+value+percent+suffix).replace(/\u0000/g,()=>literals.shift())
}

// Inspect only the selected workbook or document. No macros, links or formulas are executed.
// Keep quick reads silent. Closing or replacing the view invalidates a pending result.
let stopReading
async function readOffice(s,message,read){
  guard(s)
  stopReading?.()
  const signal=s.controller.signal
  let status
  const timer=setTimeout(()=>{
    if(!active(s))return
    status=node("div","dfa-toast dfa-reading",message)
    status.role="status"
    document.body.append(status)
  },180)
  const stop=()=>{
    clearTimeout(timer)
    status?.remove()
    signal.removeEventListener("abort",stop)
    if(stopReading===stop)stopReading=null
  }
  stopReading=stop
  signal.addEventListener("abort",stop,{once:true})
  try{
    const item=await read()
    if(stopReading===stop&&active(s))return item
  }catch(err){
    if(stopReading===stop&&active(s))throw err
  }finally{stop()}
}

async function fileBytes(s){
  guard(s)
  const r=await s.ctx.remote.workspaceFiles.readBytes(s.id,{path:s.absolutePath},{},s.controller.signal)
  guard(s)
  if(!r.ok||!r.value.eof||r.value.version!==s.version||!samePath(r.value.absolutePath,s.absolutePath))
    throw Error("文件无法完整读取，或版本已更改")
  return r.value.data
}

function officeReader(bytes){
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  const u16=i=>view.getUint16(i,true), u32=i=>view.getUint32(i,true)
  const utf=new TextDecoder("utf-8",{fatal:true}), entries=new Map()
  let end=bytes.length-22
  while(end>=Math.max(0,bytes.length-65557)&&u32(end)!==0x06054b50)end--
  if(end<0||u32(end)!==0x06054b50||u16(end+10)>4096)throw Error("Office 文件结构不支持")
  let at=u32(end+16)
  for(let i=0;i<u16(end+10);i++){
    if(u32(at)!==0x02014b50)throw Error("文件目录不可读")
    const name=utf.decode(bytes.subarray(at+46,at+46+u16(at+28)))
    if(entries.has(name))throw Error("文件条目重复")
    entries.set(name,at)
    at+=46+u16(at+28)+u16(at+30)+u16(at+32)
  }
  return async (name,optional=false,wanted)=>{
    const p=entries.get(name)
    if(p==null&&optional)return null
    if(p==null)throw Error("缺少文档内容 · "+name)
    if(u16(p+8)&1)throw Error("无法批注加密文档")
    const limit=wanted?24:6
    if(u32(p+24)>limit*1024*1024)throw Error(name+" 解压后 "+(u32(p+24)/1048576).toFixed(1)+" MiB，超过 "+limit+" MiB，请拆分文件后再试")
    const header=u32(p+42), length=u32(p+20), expected=u32(p+24)
    const start=header+30+u16(header+26)+u16(header+28)
    if(u32(header)!==0x04034b50||start+length>bytes.length)throw Error("压缩数据不完整")
    const chunk=bytes.subarray(start,start+length)
    let raw=chunk
    if(u16(p+10)===8){
      const reader=new Blob([chunk]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader()
      raw=new Uint8Array(expected)
      let offset=0
      try{
        while(true){
          const {done,value}=await reader.read()
          if(done)break
          raw.set(value,offset)
          offset+=value.length
        }
      }finally{await reader.cancel()}
      if(offset!==expected)throw Error("数据不完整")
    }else if(u16(p+10)!==0||raw.length!==expected)throw Error("无法解压")
    const source=utf.decode(raw)
    if(/<!DOCTYPE|<!ENTITY/i.test(source))throw Error("不支持外部定义")
    return wanted?sharedValues(source,wanted):parseOfficeXml(source)
  }
}
function parseOfficeXml(source){
  const xml=new DOMParser().parseFromString(source,"application/xml")
  if(xml.querySelector("parsererror"))throw Error("无法解析文件")
  return xml
}
// The string table belongs to the whole workbook. Avoid creating one huge DOM.
// Parse complete groups of entries with the original namespace declarations.
async function sharedValues(source,wanted){
  const values=new Map()
  const collect=(xml,start)=>{
    let index=start
    for(const el of xml.documentElement.children){
      if(el.localName==="extLst")continue
      if(el.localName!=="si")throw Error("无法核对共享文本顺序")
      if(wanted.has(index))values.set(index,words(el))
      index++
    }
    return index
  }
  if(source.length<=1024*1024)collect(parseOfficeXml(source),0)
  else{
    const root=/^\s*(?:<\?xml[^>]*>\s*)?(<((?:[\w.-]+:)?sst)\b[^>]*>)/.exec(source)
    if(!root||source.includes("<!"))throw Error("大型共享文本格式不支持，请拆分工作簿")
    const endTag="</"+root[2]+">"
    const end=source.lastIndexOf(endTag)
    if(end<0||source.slice(end+endTag.length).trim())throw Error("共享文本不完整")
    const boundary=/<\/(?:[\w.-]+:)?si\s*>/g
    let pos=root[0].length,index=0
    while(pos<end&&values.size<wanted.size){
      boundary.lastIndex=pos+256*1024
      const next=boundary.exec(source)?boundary.lastIndex:end
      if(next-pos>2*1024*1024)throw Error("单条共享文本过大，无法核对内容")
      index=collect(parseOfficeXml(root[1]+source.slice(pos,next)+endTag),index)
      pos=next
      if(values.size<wanted.size)await new Promise(resolve=>setTimeout(resolve,0))
    }
  }
  if(values.size!==wanted.size)throw Error("工作簿缺少选区对应的共享文本，请核对原件")
  return values
}
const tags=(el,tag)=>Array.from(el?.getElementsByTagNameNS("*",tag)||[])
const words=el=>tags(el,"t").map(t=>t.textContent).join("")
function columnName(n){
  let str=""
  for(;n>0;n=Math.floor((n-1)/26))str=String.fromCharCode((n-1)%26+65)+str
  return str
}
function cellBounds(range){
  const pair=range.split(":").map(x=>{
    const m=/^([A-Z]{1,3})([1-9]\d{0,6})$/.exec(x)
    if(!m)throw Error("无效单元格")
    return [Array.from(m[1]).reduce((v,c)=>v*26+c.charCodeAt(0)-64,0),+m[2]]
  })
  const [[x,y],[u,v]=pair[0]]=pair
  if(pair.length>2||u>16384||v>1048576||x>u||y>v)throw Error("请重选连续范围")
  return {x,y,u,v}
}
function valueOfCell(cell,shared,formats,date1904,unparsed){
  const raw=tags(cell,"v")[0]?.textContent, type=cell.getAttribute("t")
  if(type==="inlineStr")return words(cell)
  if(raw==null||raw==="")return tags(cell,"f").length?"[未保存计算结果]":""
  if(type==="s")return shared.get(+raw)
  if(type==="b")return raw==="1"?"TRUE":"FALSE"
  if(type&&type!=="n")return raw
  const style=cell.getAttribute("s")
  const code=formats[+style]??(style==null&&!formats.length?"General":null)
  const value=excelText(raw,code,date1904)
  if(value!==undefined)return value
  unparsed.add(cell.getAttribute("r"))
  return raw
}
function cellWarning(n,withHeaders=n.includeHeaders){
  const cells=[...(n.formatCells||[])]
  if(withHeaders&&n.headerFormatCells)cells.push(...n.headerFormatCells)
  if(!cells.length)return ""
  return cells.slice(0,8).join("、")+(cells.length>8?" 等":"")+" 的格式未还原，读取时已保留原始值，请核对。"
}
async function spreadsheet(s,n){
  const xml=officeReader(await fileBytes(s))
  const wb=await xml("xl/workbook.xml"), rels=await xml("xl/_rels/workbook.xml.rels")
  const def=tags(wb,"sheet").find(el=>el.getAttribute("name")===n.sheet)
  if(!def||!["visible",null].includes(def.getAttribute("state")))throw Error("请切换到可见工作表")
  const rid=def.getAttribute("r:id")
  const link=tags(rels,"Relationship").find(r=>r.getAttribute("Id")===rid)?.getAttribute("Target")
  if(!link||! /^(\/?xl\/)?worksheets\/[^/]+\.xml$/.test(link))throw Error("无法识别工作表")
  const sheet=await xml("xl/"+link.replace(/^\/?xl\//,""))
  const date1904=["1","true"].includes(tags(wb,"workbookPr")[0]?.getAttribute("date1904"))
  const unparsed=new Set()
  const styles=await xml("xl/styles.xml",true)
  const fmt=new Map(tags(styles,"numFmt").map(el=>[el.getAttribute("numFmtId"),el.getAttribute("formatCode")]))
  const formats=tags(tags(styles,"cellXfs")[0],"xf").map(f=>excelFormat(f.getAttribute("numFmtId")||"0",fmt))
  let range=cellBounds(n.address)
  const merged=tags(sheet,"mergeCell").map(m=>m.getAttribute("ref"))
  for(const ref of merged){
    const {x,y,u,v}=cellBounds(ref)
    if(range.x<=u&&range.u>=x&&range.y<=v&&range.v>=y){
      range={x:Math.min(range.x,x),y:Math.min(range.y,y),u:Math.max(range.u,u),v:Math.max(range.v,v)}
    }
  }
  const {x,y,u,v}=range
  if((u-x+1)*(v-y+1)>200)throw Error("本次选中 "+((u-x+1)*(v-y+1))+" 格，最多 200 格，请分批选择")
  const start=columnName(x)+y,end=columnName(u)+v
  n.address=start===end?start:start+":"+end
  n.loc=n.sheet+" · "+n.address
  const hidden=el=>["true","1"].includes(el.getAttribute("hidden"))
  const hiddenRows=new Set(tags(sheet,"row").filter(hidden).map(el=>+el.getAttribute("r")))
  const hiddenCols=tags(sheet,"col").filter(hidden).map(c=>[+c.getAttribute("min"),+c.getAttribute("max")])
  const cells=new Map(tags(sheet,"c").map(c=>[c.getAttribute("r"),c]))
  const wanted=new Set()
  for(let row=y;row<=v;row++)for(let col=x;col<=u;col++){
    for(const [c,r] of [[col,row],[col,1],[1,row]]){
      if(hiddenRows.has(r)||hiddenCols.some(([a,b])=>c>=a&&c<=b))continue
      const cell=cells.get(columnName(c)+r)
      if(cell?.getAttribute("t")!=="s"||((c!==col||r!==row)&&tags(cell,"f").length))continue
      const index=tags(cell,"v")[0]?.textContent
      if(!/^\d{1,9}$/.test(index))throw Error("共享文本编号无效")
      wanted.add(+index)
    }
  }
  const shared=wanted.size?await xml("xl/sharedStrings.xml",false,wanted):new Map()
  guard(s)
  const skip=[],formulas=[],lines=[],grid=[]
  for(let row=y;row<=v;row++){
    const values=[]
    for(let col=x;col<=u;col++){
      const key=columnName(col)+row,cell=cells.get(key)
      if(hiddenRows.has(row)||hiddenCols.some(([a,b])=>col>=a&&col<=b)){skip.push(key);values.push("[隐藏]");continue}
      const f=tags(cell,"f")[0]?.textContent
      if(f)formulas.push(key+"　"+(/[\[\]\\:"']|https?|hyperlink|external/i.test(f.replace(/\$?[A-Z]{1,3}\$?\d+:\$?[A-Z]{1,3}\$?\d+/gi,""))?"[已隐藏可能含外部信息的公式]":"="+f))
      values.push(cell?valueOfCell(cell,shared,formats,date1904,unparsed):"")
    }
    grid.push(values)
    lines.push(values.join("\t"))
  }
  if(skip.length)n.loc+=" · 已跳过 "+skip.join("、")
  const headers=[],headerIssues=new Set()
  function candidate(col,row){
    if(hiddenRows.has(row)||hiddenCols.some(([a,b])=>col>=a&&col<=b))return
    const key=columnName(col)+row,cell=cells.get(key)
    if(!cell||tags(cell,"f").length)return
    const value=valueOfCell(cell,shared,formats,date1904,headerIssues)
    if(value&&value.length<=120)headers.push(key+" "+value)
    else headerIssues.delete(key)
  }
  if(y>1)for(let col=x;col<=u;col++)candidate(col,1)
  if(x>1)for(let row=y;row<=v;row++)candidate(1,row)
  n.formatCells=[...unparsed]
  n.headerFormatCells=[...headerIssues]
  n.grid=grid
  n.headers=headers.join(" · ")
  n.text=lines.join("\n")
  n.formulas=formulas.join("\n")
  if(!n.text.trim())n.text="[空值]"
  if(n.text.length+n.formulas.length>6000)throw Error("选区内容过长，请分批选择")
  return n
}
async function cellNote(s){
  const n=readCells(s.body),bounds=cellBounds(n.address)
  const count=(bounds.u-bounds.x+1)*(bounds.v-bounds.y+1)
  if(count>200)throw Error("本次选中 "+count+" 格，最多 200 格，请分批选择")
  const item=await readOffice(s,"正在读取选中的单元格…",()=>spreadsheet(s,n))
  if(!item)return
  delete item.grid
  edit(s,fresh(s,item))
}

async function originalWord(s){
  const doc=await readOffice(s,"正在读取 Word 原文…",async()=>officeReader(await fileBytes(s))("word/document.xml"))
  if(!doc)return
  const paragraphs=tags(doc,"p").map(p=>tags(p,"t")
    .filter(t=>{
      for(let e=t.parentElement;e;e=e.parentElement)if(["del","moveFrom"].includes(e.localName))return false
      return !tags(t.parentElement,"vanish").length
    })
    .map(t=>t.textContent).join(""))
  const el=panel(s,"按 Word 原文批注")
  el.append(node("p","dfa-muted","按文档中的段落顺序读取。点击一段或拖选段内文字后核对。"))
  const list=node("div","dfa-list")
  el.append(list)
  paragraphs.forEach((text,i)=>{
    if(!text.trim())return
    const b=button(text,()=>{
      const selection=getSelection()
      const part=selection.rangeCount&&!selection.isCollapsed&&b.contains(selection.anchorNode)&&b.contains(selection.focusNode)?textPart(b,selection.getRangeAt(0)):null
      const exact=part?.exact||text
      if(exact.length>6000)throw Error("请缩小选区")
      edit(s,fresh(s,{kind:"word",text:exact,paragraph:i,loc:"Word 原文第 "+(i+1)+" 段 · 第 "+(Array.from(text.slice(0,part?.start||0)).length+1)+"–"+Array.from(text.slice(0,(part?.start||0)+exact.length)).length+" 字"}))
    },"dfa-file dfa-word")
    b.dataset.paragraph=i
    list.append(b)
  })
  return list
}

async function cellReview(s,n){
  const live=await readOffice(s,"正在从原表核对单元格…",()=>spreadsheet(s,{address:n.address,sheet:n.sheet,kind:"cells"}))
  if(!live)return
  const el=panel(s,"定位到 "+n.sheet+" · "+n.address)
  el.append(node("div","dfa-muted","以下是从原文件重新读取的选区。工作表中的滚动位置保持不变。"))
  const warning=cellWarning(live,false)
  if(warning)el.append(node("p","dfa-warn",warning))
  const {x,y,u,v}=cellBounds(live.address)
  const box=node("div","dfa-list")
  const table=node("table","dfa-grid"),head=node("tr")
  head.append(node("th","",""))
  for(let col=x;col<=u;col++)head.append(node("th","",columnName(col)))
  table.append(head)
  for(let r=y;r<=v;r++){
    const tr=node("tr")
    tr.append(node("th","",String(r)))
    for(const value of live.grid[r-y])tr.append(node("td","",value))
    table.append(tr)
  }
  box.append(table)
  el.append(box,node("p","dfa-muted",live.loc))
  if(live.text!==n.text)el.append(node("div","dfa-warn","保存的摘录与原表数值不同"),node("pre","dfa-quote",n.text))
  el.append(node("p","dfa-comment",n.comment),button("查看批注",()=>edit(s,n)))
}

// An attachment belongs to this quote only if the host returned its exact runtime ID.
function composerFor(s){
  guard(s)
  const binding=s.ctx.sessions.binding(s.id)
  const composer=binding&&s.ctx.conversation.input.for(binding.ctx)
  if(!composer?.canInsertReferences()||s.live.current.input.phase!=="plain")throw Error("当前草稿不可编辑，请稍后重试")
  return {composer,ordinary:binding.session.getSnapshot().subagent===null}
}
function addCrops(s,notes){
  if(!notes.length)return []
  const {composer,ordinary}=composerFor(s)
  const service=s.ctx.conversation
  if(!service.createDrafts||!service.releaseDraftAttachment||!service.resolveDraftAttachments)
    throw Error("当前只能引用位置和说明，AI 看不到图片。请取消附图后重试")
  const files=notes.map(n=>{
    const bytes=Uint8Array.from(atob(n.image.split(",")[1]),c=>c.charCodeAt(0))
    return new File([bytes],"批注-"+n.no+".png",{type:"image/png"})
  })
  const drafts=service.createDrafts(s.id,files,ordinary)
  const ids=drafts.map(d=>d.id)
  if(!composer.addAttachments(ids)){
    service.releaseDraftAttachments(drafts)
    throw Error("图片未能加入，请核对附图选择")
  }
  return ids
}
function detach(s,ids){
  if(!ids.length)return
  const {composer}=composerFor(s)
  for(const id of ids)if(composer.removeAttachment(id))s.ctx.conversation.releaseDraftAttachment(id)
}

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

// The native editor is the only source of truth for unsent quotes.
const detail="文件批注 · 点击编辑或定位"
function chatFor(s){
  const matches=[...views].filter(v=>!v.root&&v.key===s.key&&active(v))
  if(matches.length!==1)throw Error("请展开原对话的输入框")
  return matches[0]
}
function nativeQuotes(s){
  const card=s.button.closest("[data-composer-card]")
  const list=[]
  for(const chip of card?.querySelectorAll("[data-composer-quote]")||[]){
    const label=chip.querySelector("[data-quote-preview-text]")
    if(!label?.children[1]?.textContent.endsWith(" "+detail))continue
    const body=label.lastElementChild.textContent
    const note=s.records.get(body)||readQuote(body)
    if(note){
      chip.dataset.dfaQuote="true"
      list.push({chip,body,note})
    }
  }
  return list
}
function refresh(s){
  const chat=[...views].find(v=>!v.root&&v.key===s.key&&v.records&&active(v))
  const live=chat?nativeQuotes(chat):[]
  const notes=live.map(({body,note})=>({...note,body}))
  for(const v of views)if(v.key===s.key){
    v.notes=notes
    const label=(v.root?"批注":"文件批注")+(notes.length?" "+notes.length:"")
    if(v.button.textContent!==label)v.button.textContent=label
    v.schedule?.()
  }
}
function syncQuotes(s){
  if(s.live.current.removed){unfinished.delete(s.key);s.records.clear();return}
  if(!active(s)||s.replacing)return
  const {phase,attachmentIds}=s.live.current.input
  const live=nativeQuotes(s)
  const bodies=new Set(live.map(q=>q.body))
  for(const [body,n] of s.records){
    if(bodies.has(body)){
      n.mounted=true
      if(n.withImage&&n.ids?.length&&phase==="plain"&&!attachmentIds.includes(n.ids[0])&&!n.missing){
        n.missing=true
        notify(s,"批注 #"+n.no+" 的截图已移除，请点引用更新附图选择")
      }
    }else if(n.mounted&&phase==="plain"){
      // A successful send transfers the attachment to Harness. Only detach IDs still in the editor.
      const ids=(n.ids||[]).filter(id=>attachmentIds.includes(id))
      if(ids.length)try{detach(s,ids)}catch{notify(s,"请核对输入框中剩余的截图")}
      s.records.delete(body)
      unfinished.get(s.key)?.delete(n.id)
    }
  }
  refresh(s)
}
function linkQuotes(s){
  const area=s.button.closest("[data-composer-card]")
  s.records=new Map()
  let frame
  s.sync=()=>{
    if(!frame)frame=requestAnimationFrame(()=>{frame=null;syncQuotes(s)})
  }
  const observer=new MutationObserver(events=>{
    if(events.some(e=>!s.button.contains(e.target)))s.sync()
  })
  if(area)observer.observe(area,{childList:true,subtree:true})
  s.controller.signal.addEventListener("abort",()=>{observer.disconnect();cancelAnimationFrame(frame);s.records.clear()})
  area?.addEventListener("click",async e=>{
    const chip=e.target.closest("[data-composer-quote]")
    if(!chip||e.target.closest("button")||!active(s))return
    const found=nativeQuotes(s).find(q=>q.chip===chip)
    if(!found)return
    try{
      const n=found.note.version?found.note:await resolveQuote(s,found.note)
      if(chip.isConnected)edit(s,{...n,body:found.body,id:n.id||crypto.randomUUID()})
    }catch(err){notify(s,err.message)}
  },{capture:true,signal:s.controller.signal})
  s.sync()
}
function summary(n,body){
  const title="#"+n.no+" "+n.file.split("/").pop()+" · "+n.loc
  const line=(n.comment||n.text).replace(/\s+/g," ").trim()
  return {title,label:"#"+n.no+" "+n.file.split("/").pop()+" · "+line.slice(0,32)+(line.length>32?"…":""),detail,body}
}
async function commit(s,record){
  const current=popup
  if(!current||current.saving)return
  current.saving=true
  try{
    guard(s)
    const chat=chatFor(s),{actions}=chat.live.current
    const start=actions.captureInsertion()
    if(start.start!==start.end)throw Error("请先取消输入框里的文字选区")
    const n={...record}
    await check(s,n)
    n.stamp=await fileStamp(s.key,n)
    guard(s);guard(chat)
    if(current!==popup)return
    const live=nativeQuotes(chat)
    const end=actions.captureInsertion()
    if(end.draftRev!==start.draftRev||end.start!==end.end||chat.live.current.input.phase!=="plain")
      throw Error("输入框内容已变，请核对后再试")
    const old=record.body&&live.filter(q=>q.body===record.body)
    if(record.body&&old?.length!==1)throw Error("原引用已移除或重复，请重新选择")
    const prior=old?.[0]
    const remove=prior?.chip.querySelectorAll("button[type=button]")
    if(prior&&remove.length!==1)throw Error("无法安全更新这条引用")
    n.no=prior?n.no:1+Math.max(chat.lastNo||0,...live.map(q=>q.note.no))
    n.rev=prior?n.rev+1:1
    const keep=prior&&n.withImage&&n.ids?.length&&chat.live.current.input.attachmentIds.includes(n.ids[0])
    if(n.withImage&&!keep&&!n.image)throw Error("请重新框选截图或取消附图")
    const body=serialize(n,!!n.withImage)
    if(body.length>60000)throw Error("原文、位置和批注合计超过 60000 字符，请分为多条引用")
    if(!readQuote(body))throw Error("无法核对引用位置或内容，请重新选择")
    const added=n.withImage&&!keep?addCrops(chat,[n]):[]
    const previousIds=n.ids||[]
    n.ids=keep?previousIds:added
    n.body=body;n.mounted=false;n.missing=false
    chat.replacing=true
    try{
      if(prior){
        prior.chip.closest("[data-composer-input]")?.focus({preventScroll:true})
        remove[0].click()
        if(prior.chip.isConnected)await new Promise(resolve=>requestAnimationFrame(resolve))
        guard(chat)
        if(prior.chip.isConnected)throw Error("原引用暂时无法更新")
      }
      if(!actions.insertQuote(body,summary(n,body)))throw Error("输入框暂不可写，请重试")
    }catch(err){
      if(active(chat)){
        if(prior&&!prior.chip.isConnected)actions.insertQuote(prior.body,summary(prior.note,prior.body))
        detach(chat,added)
      }
      throw err
    }finally{chat.replacing=false;chat.sync()}
    if(prior)chat.records.delete(prior.body)
    chat.lastNo=Math.max(chat.lastNo||0,n.no)
    chat.records.set(body,n)
    if(!keep&&previousIds.length)detach(chat,previousIds)
    unfinished.get(s.key)?.delete(n.id)
    if(current===popup)dismiss(false)
    refresh(chat)
    const message=prior?"已更新批注":"已加入对话"
    requestAnimationFrame(()=>{
      if(active(chat)&&nativeQuotes(chat).some(q=>q.body===body))notify(chat,message+" #"+n.no)
    })
  }finally{current.saving=false}
}

const views=new Set(), unfinished=new Map()
let popup
const changed=s=>!!s.root?.querySelector("[data-textpreview-changed],[data-textpreview-meta-failed]")
function active(s) {
  return views.has(s)&&s.button.isConnected&&!!s.button.getClientRects().length&&!s.live.current.removed&&
    (!s.root||s.root.dataset.textpreviewUrl===s.url)
}
function guard(s) {
  if (!active(s)||!s.cwd) throw Error("请回到原来的对话再操作")
  if(!s.root)return
  if(s.root.querySelector("[data-textpreview-changed]"))throw Error("原文件已变化，请刷新预览后重新选择")
  if(s.root.querySelector("[data-textpreview-meta-failed]"))throw Error("Harness 未能读取文件信息，请刷新预览后重试")
  if(s.issue)throw Error(s.issue)
  if(!s.file)throw Error("正在核对文件来源，请稍候再试")
}
async function version(s,file) {
  guard(s)
  if(file===".")throw Error("请选择文件")
  const location=locationOf(s,file)
  const r=await s.ctx.remote.workspaceFiles.stat(s.id,location)
  guard(s)
  if(!r.ok)throw Error(fileFailure(r.error))
  if(!samePath(r.value.absolutePath,location.path))throw Error("文件实际位置与所选路径不符，请从「工作区文件」打开原文件")
  if(!r.value.version)throw Error("未能获取文件版本，请刷新文件后重试")
  return r.value.version
}
function fileFailure(error){
  switch(error?.code){
    case "workspace-file/not-found":return "找不到文件，可能已移动或删除，请刷新目录"
    case "workspace-file/not-regular-file":return "无法读取此文件类型，请选择原文件而非链接或目录"
    case "workspace-file/outside-workspace":return "文件不在当前会话的工作目录中，请切换到对应工作区"
    case "workspace-file/too-large":return "文件超出 Harness 的读取大小限制"
    case "gateway/forbidden":case "gateway/permission-denied":return "Harness 未授权当前会话读取此文件"
    default:return "Harness 未能读取文件，请先在自带预览中打开核对"
  }
}
async function verifyAttachment(s,n){
  const v=await lookup(s,n.upload)
  if(v.name!==n.file||v.message!==n.message||v.slot!==n.slot)throw Error("原附件已变化")
  const stat=await s.ctx.remote.workspaceFiles.stat(s.id,{path:v.path})
  guard(s)
  if(!stat.ok||!samePath(stat.value.absolutePath,v.path)||!stat.value.version)throw Error("附件已不可用")
  return {path:v.path,version:stat.value.version}
}
async function check(s,n) {
  if(n.upload){
    const verified=await verifyAttachment(s,n)
    if(n.version!==verified.version)throw Error("附件已变化，请核对原文")
    return verified.path
  }
  if(await version(s,n.file)!==n.version)throw Error(n.file+" 已变化，请重新选择内容")
}
function fresh(s,selection) {
  guard(s)
  if (!s.version) throw Error("正在核对文件版本，请稍候再试")
  return {...selection,origin:s.origin,upload:s.upload,message:s.message,slot:s.slot,turn:s.turn,id:crypto.randomUUID(),file:s.file,version:s.version,comment:""}
}

async function jump(s,n,historical=false) {
  const path=await check(s,n)
  guard(s)
  dismiss()
  const {file,origin,upload,message,slot,turn}=n
  s.ctx.sidebarRight.openResource(registerFile(s,{file,origin,upload,message,slot,turn},path||file))
  for(let i=0;i<70;i++){
    await new Promise(resolve=>setTimeout(resolve,120))
    const v=[...views].find(v=>v.key===s.key&&sameFile(n,v)&&active(v))
    if(!v||v.version!==n.version||changed(v))continue
    if(n.kind==="element"){await htmlOutline(v,n);return}
    if(n.kind==="area"){
      if(!n.rect){notify(v,"旧版网页区域仅记录位置 · "+n.loc);return}
      if(!rectangles(v.body,n).length)continue
      flash(v,n)
      notify(v,"已标出原窗口中的相对位置，请核对滚动位置和页面布局")
      return
    }
    if(n.kind==="word"){
      const list=await originalWord(v)
      if(!list)return
      const item=list?.querySelector('[data-paragraph="'+n.paragraph+'"]')
      if(item&&item.textContent.includes(n.text)){item.scrollIntoView({block:"center"});item.classList.add("dfa-quote")}else notify(v,"未匹配原文段落")
      return
    }
    if(n.kind==="cells"){await cellReview(v,n);return}
    const page=n.page||n.parts?.[0]?.page
    const target=page&&v.body.querySelector('[data-pdf-preview] [data-page-number="'+page+'"]')
    if(target&&i%10===0)target.scrollIntoView({block:"center"})
    if(n.kind==="text"&&n.parts.length>1){
      const visible=n.parts.filter(p=>textRange(v.body,p))
      if(visible.length!==n.parts.length){
        if(i===69)notify(v,"部分页尚未加载，请按引用中的页码核对")
        continue
      }
    }
    const r=rectangles(v.body,n)[0]
    if(r){
      v.track()
      if(historical)flash(v,n)
      const b=v.body.getBoundingClientRect()
      v.body.scrollBy(0,r.top-b.top-b.height/3)
      v.schedule()
      if(!historical)notify(v,"#"+n.no+" · "+n.loc)
      return
    }
  }
  notify(s,"未能定位，请核对文件版本和预览页")
}

async function bindPreview(s) {
  const expected=resource(s.id,s.absolutePath)
  // Native file cards may retain a lowercase Windows drive letter.
  const normalized=s.url.replace(/^(dsh-resource:\/\/file\/session\/[^/]+\/)([a-z]):\//,(_,prefix,drive)=>prefix+drive.toUpperCase()+":/")
  if(normalized!==expected)throw Error("预览地址与文件来源不符，请从「工作区文件」或「对话文件」重新打开")
  if(!s.file)await restoreSource(s,s.absolutePath)
  if(s.upload){
    const verified=await verifyAttachment(s,s)
    if(!samePath(s.absolutePath,verified.path))throw Error("请重新打开此附件")
    s.version=verified.version
  }else s.version=await version(s,s.file)
  s.schedule()
}

function watch(s) {
  let frame
  s.schedule=()=>{if(!frame&&!s.controller.signal.aborted)frame=requestAnimationFrame(()=>{frame=0;draw(s)})}
  // A sliding sidebar changes viewport coordinates without resizing its body.
  // Track the bounding box during transitions, never redraw a stationary marker.
  let followFrame,until=0,last
  function follow(){
    followFrame=0
    if(s.controller.signal.aborted)return
    const b=s.body.getBoundingClientRect()
    const current=[b.left,b.top,b.width,b.height].join(",")
    if(last!==current){last=current;s.schedule()}
    if(performance.now()<until)followFrame=requestAnimationFrame(follow)
  }
  function track(){
    until=performance.now()+950
    if(!followFrame)followFrame=requestAnimationFrame(follow)
  }
  track()
  s.track=track
  const observer=new MutationObserver(s.schedule)
  observer.observe(s.body,{subtree:true,childList:true,characterData:true})
  const resize=new ResizeObserver(s.schedule)
  resize.observe(s.body)
  const opts={signal:s.controller.signal,capture:true}
  window.addEventListener("scroll",s.schedule,opts)
  window.addEventListener("resize",s.schedule,opts)
  for(const event of ["transitionrun","transitionend","animationstart","animationend"])window.addEventListener(event,e=>{
    if(e.target?.contains?.(s.body)||s.body.contains(e.target))track()
  },opts)
  const selection=keyboard=>requestAnimationFrame(async()=>{
    if(!active(s)||popup&&!popup.offer)return
    try{
      const picked=captureText(s.body)
      if(!picked){if(popup?.offer&&popup.s===s)dismiss(false);return}
      const range=getSelection().getRangeAt(0)
      if(!s.version&&s.ready){
        await s.ready
        const sel=getSelection()
        if(!active(s)||popup?.editing||!sel?.rangeCount||sel.getRangeAt(0)!==range)return
      }
      offer(s,fresh(s,picked),range.getBoundingClientRect(),keyboard)
    }catch(err){notify(s,err.message)}
  })
  s.body.addEventListener("mouseup",()=>selection(false),opts)
  const ownsSelection=()=>{
    const sel=getSelection()
    return active(s)&&sel&&!sel.isCollapsed&&s.body.contains(sel.anchorNode)&&s.body.contains(sel.focusNode)
  }
  window.addEventListener("keyup",e=>{
    if(e.isComposing||popup&&!popup.offer||!ownsSelection())return
    if(e.key==="Shift"||e.shiftKey&&/^(Arrow|End|Home|Page)/.test(e.key)||
      (e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="a")selection(false)
  },opts)
  window.addEventListener("keydown",e=>{
    if(e.isComposing||popup&&!popup.offer||!ownsSelection())return
    if(e.key==="Enter"&&e.altKey){
      e.preventDefault();e.stopPropagation();selection(true)
    }
  },opts)
  function bind(){
    if(s.controller.signal.aborted)return
    if(!active(s)){setTimeout(bind,400);return}
    s.ready=bindPreview(s).catch(err=>{s.issue=err.message})
  }
  bind()
  return ()=>{observer.disconnect();resize.disconnect();cancelAnimationFrame(frame);cancelAnimationFrame(followFrame)}
}

async function apply(ctx) {
  await ctx.remote.$mount(bridge())
  ctx.inject(["slots","sidebarRight","remote","remote:workspaceFiles","remote:deepNoteFiles","sessions","conversation","uiConversation"],mount)
}
function mount(ctx) {
  registerHistory(ctx)
  const style=node("style","",styles)
  document.head.append(style)
  const keys=e=>{
    if(e.isComposing)return
    if(!popup){
      if(e.key==="Escape")stopReading?.()
      return
    }
    if(e.key==="Escape"){e.preventDefault();e.stopPropagation();dismiss();return}
    const {el,offer}=popup
    if(e.key!=="Tab"&&!(offer&&["ArrowLeft","ArrowRight"].includes(e.key)))return
    if(!offer&&!el.contains(e.target))return
    const actions=[...el.querySelectorAll("button:enabled,textarea:enabled,input:enabled,select:enabled")].filter(b=>b.getClientRects().length)
    if(!actions.length)return
    const i=actions.indexOf(document.activeElement),back=e.shiftKey||e.key==="ArrowLeft"
    if(i<0||offer||back&&i===0||!back&&i===actions.length-1){
      e.preventDefault();e.stopPropagation()
      actions[i<0?0:(i+(back?-1:1)+actions.length)%actions.length].focus()
    }
  }
  const outside=e=>{
    if(!popup){stopReading?.();return}
    if(popup.saving||popup.el.contains(e.target))return
    const back=popup.offer&&popup.el.contains(document.activeElement)&&popup.focusBack
    dismiss(false)
    // Let the browser focus the clicked control first. Only restore a lost keyboard focus.
    if(back&&e.button===0)requestAnimationFrame(()=>{
      if(!popup&&document.activeElement===document.body&&back.isConnected&&back.getClientRects().length)
        back.focus({preventScroll:true})
    })
  }
  window.addEventListener("keydown",keys,true)
  window.addEventListener("pointerdown",outside,true)
  ctx.on?.("dispose",()=>{
    style.remove()
    window.removeEventListener("keydown",keys,true)
    window.removeEventListener("pointerdown",outside,true)
    dismiss(false);unfinished.clear();opened.clear()
  })
  function Entry(p) {
    const id=p.sessionId, cwd=p.useSessions(x=>x.byId[id]?.projectionValues?.workingDirectory||x.byId[id]?.cwd)
    const input=p.useInput(x=>x),removed=p.useSession(x=>x.removed)
    const button=React.useRef(), live=React.useRef()
    const [attempt,retry]=React.useReducer(x=>x+1,0)
    live.current={input,actions:p.inputActions,removed}
    React.useLayoutEffect(()=>{
      const btn=button.current, root=btn.closest("[data-textpreview-url]")
      // The header may mount during the loading state, before the preview has a URL.
      if(p.absolutePath&&(!root||!root.querySelector("[data-textpreview-body]"))){
        const timer=setTimeout(retry,Math.min(800,40+attempt*40))
        return ()=>clearTimeout(timer)
      }
      const file=p.absolutePath&&relative(cwd,p.absolutePath)
      const s={key:JSON.stringify([cwd,id]),id,cwd,ctx,file,button:btn,live,root,controller:new AbortController()}
      views.add(s)
      let stop
      if(root){
        s.url=root.dataset.textpreviewUrl
        s.body=root.querySelector("[data-textpreview-body]")
        s.layer=node("div","dfa-layer")
        document.body.append(s.layer)
        s.absolutePath=p.absolutePath
        Object.assign(s,opened.get(s.url)||{})
        stop=watch(s)
      }
      if(!root){linkQuotes(s);linkHistory(s)}
      btn.onclick=()=>{try{guard(s);home(s)}catch(err){notify(s,err.message)}}
      if(cwd)refresh(s)
      return ()=>{
        if(s.live.current.removed)unfinished.delete(s.key)
        views.delete(s);s.controller.abort();stop?.();s.layer?.remove();s.toast?.remove()
        if(popup?.s===s)dismiss()
        clearTimeout(s.flashTimer);btn.onclick=null
      }
    },[id,cwd,p.absolutePath,attempt])
    React.useLayoutEffect(()=>{
      if(!p.absolutePath)for(const s of views)if(s.live===live)s.sync?.()
    },[input.attachmentIds,input.phase])
    return React.createElement("button",{type:"button",className:"dfa-entry",ref:button,title:"DeepNote · 文件批注", "data-dfa":p.absolutePath?"doc":"chat"},p.absolutePath?"批注":"文件批注")
  }
  for(const name of ["conversation.input.left","sidebar.right.tab.document.actions"]){
    ctx.slots.inject(name,()=>ctx.slots.register({name,id:"dsh-deepnote"},Entry))
  }
}

return {apply,inject:["slots","sidebarRight","remote","remote:workspaceFiles","sessions","conversation","uiConversation"]}
}})

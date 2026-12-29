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

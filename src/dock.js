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

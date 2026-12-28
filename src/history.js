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

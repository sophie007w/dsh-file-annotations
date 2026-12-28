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

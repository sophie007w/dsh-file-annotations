import {bridge} from "./src/bridge.js"
import {absoluteFile,relative} from "./src/logic.js"

export const inject=["sessions","attachments","sessionPersistence","typert","workspaceFiles"]
const maxPreview=32*1024*1024

// Only durable user-message blocks and explicit deliveries are eligible. Names never select objects.
export function enumerate(events,cwd){
  const items=[]
  let message=0
  for(const {type,seq,data} of events){
    if(type==="user/message"&&data.role==="user"&&["user","retry"].includes(data.source?.kind)){
      message++
      let fileIndex=0
      for(const [i,part] of data.content.entries()){
        if(part.type!=="file")continue
        const ref=part.attachment,slot=fileIndex++
        if(!ref||!ref.name||/[\\/\x00-\x1f]/.test(ref.name)||!ref.attachmentId)continue
        items.push({key:seq+"."+i,kind:"upload",messageId:data.id,message,slot,name:ref.name,size:ref.bytes,ref})
      }
    }
    if(type==="deliverables/presented"&&Number.isSafeInteger(data.turn)&&data.turn>0&&data.callId&&Array.isArray(data.files)){
      for(const [i,f] of data.files.entries()){
        const file=typeof f?.path==="string"&&relative(cwd,f.path.replace(/^\.[\\/](?![\\/])/,""))
        if(file)items.push({key:seq+"."+i,kind:"delivery",turn:data.turn,name:file})
      }
    }
  }
  return items
}

async function sessionEvents(ctx,id,signal){
  const session=ctx.sessions.get(id)
  if(session)return session.snapshotEvents()
  const handle=await ctx.sessionPersistence.open(id,"read",{signal})
  try{return (await handle.read(0,undefined,{signal})).events}
  finally{await handle.close()}
}

export async function resolveFile(ctx,{sessionId,workspaceRoot},key,signal){
  if(!sessionId||!workspaceRoot||!/^list$|^\d+\.\d+$/.test(key))throw Error("无效的文件标识")
  const records=enumerate(await sessionEvents(ctx,sessionId,signal),workspaceRoot)
  if(key==="list"){
    return {items:records.slice(-500).map(({ref,...item})=>item),truncated:records.length>500}
  }
  const item=records.find(it=>it.key===key)
  if(!item||item.kind!=="upload")throw Error("未找到当前会话的附件")
  const {ref}=item
  if(!Number.isSafeInteger(ref.bytes)||ref.bytes<0||ref.bytes>maxPreview)throw Error("超出预览限制")
  if(!/\.(md|markdown|docx|pptx|xlsx|pdf|html?)$/i.test(ref.name))throw Error("格式不支持")
  let size=0
  for await(const bytes of ctx.attachments.readFileStream(ref,signal)){
    signal?.throwIfAborted()
    size+=bytes.length
    if(size>ref.bytes)throw Error("大小不符")
  }
  if(size!==ref.bytes)throw Error("附件不完整")
  const path=ctx.attachments.fileHostPath(ref)
  if(!absoluteFile(path)?.endsWith("/"+ref.name))throw Error("无本地预览路径")
  return {path,name:item.name,message:item.message,slot:item.slot,key}
}

export function apply(ctx){
  const api=bridge()
  const service={
    async resolve(scope,key,signal){
      try{const local=scope.roots.filter(root=>root.host.kind==="local")
        if(local.length!==1)throw Error("需要本机工作目录")
        return JSON.stringify(await resolveFile(ctx,{sessionId:scope.sessionId,workspaceRoot:local[0].rootDir},key,signal))}
      catch{return JSON.stringify({error:"文件不存在、已损坏、超出限制或无法访问"})}
    }
  }
  service.typertRemote=Object.freeze({service,serviceKey:"annotationFiles",namespace:"annotationFiles"})
  ctx.provide("annotationFiles",service)
  ctx.typert.register({package:api.package,face:"host",schemas:[],invocations:api.descriptors,model:{services:[],events:[],objects:[]}})
}

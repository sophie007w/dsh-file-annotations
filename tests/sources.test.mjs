import test from "node:test"
import assert from "node:assert/strict"
import {enumerate,resolveFile} from "../index.js"
import {columnName,cellBounds} from "../src/office.js"
import {serialize} from "../src/logic.js"
import {bridge} from "../src/bridge.js"
const member={attachmentId:"stored-id",name:"方案.md",bytes:4}
const message={type:"user/message",seq:12,data:{id:"message-a",role:"user",source:{kind:"user"},content:[
  {type:"text",text:"我说的 /ws/other.pdf 并不构成交付件"},
  {type:"file",attachment:member}
]}}
const events=[message,{...message,seq:13,data:{...message.data,id:"message-b",content:[{type:"file",attachment:{...member,attachmentId:"other-id"}}]}},
  {type:"deliverables/presented",seq:14,data:{turn:2,callId:"demo",files:[{path:"/ws/方案.md"},{path:"../outside"},{path:"/other/private"}]}}]
const scope={sessionId:"test",workspaceRoot:"/ws"}
const ctx={
  sessions:{get:id=>({snapshotEvents:()=>id==="test"?events:[]})},
  attachments:{
    async *readFileStream(){yield new Uint8Array(4)},
    fileHostPath:ref=>"/stored/"+ref.attachmentId+"/"+ref.name
  }
}
test("只列出本会话的真实附件块和工作目录内的显式交付",async()=>{
  assert.equal(enumerate(events,"/ws").length,3)
  const data=await resolveFile(ctx,scope,"list")
  assert.deepEqual(data.items.map(n=>n.key),["12.1","13.0","14.0"])
  assert.doesNotMatch(JSON.stringify(data),/stored-id|other-id|outside|other.pdf|private/)
})
test("两个同名上传件只按消息位置读取，其他会话和任意路径均被拒绝",async()=>{
  const a=await resolveFile(ctx,scope,"12.1")
  const b=await resolveFile(ctx,scope,"13.0")
  assert.notEqual(a.path,b.path)
  for(const key of ["12.0","12.2","14.0","../file","/ws/方案.md","stored-id"])await assert.rejects(resolveFile(ctx,scope,key))
  await assert.rejects(resolveFile(ctx,{...scope,sessionId:"different"},"12.1"))
})
test("缺字节、存储错误和取消均不返回文件路径",async()=>{
  for(const read of [async function*(){yield new Uint8Array(3)},async function*(){throw Error("损坏")}]){
    await assert.rejects(resolveFile({...ctx,attachments:{...ctx.attachments,readFileStream:read}},scope,"12.1"))
  }
  await assert.rejects(resolveFile(ctx,scope,"12.1",AbortSignal.abort()))
})
test("冷会话只读打开，用完释放",async()=>{
  let closed=false
  const service={...ctx,sessions:{get:()=>null},sessionPersistence:{open:async(id,mode)=>{
    assert.equal(id,"test");assert.equal(mode,"read")
    return {read:async()=>({events}),close:async()=>{closed=true}}
  }}}
  await resolveFile(service,scope,"12.1")
  assert.equal(closed,true)
})
test("调用声明使用会话权限查找并校验入参",()=>{
  const {parameters:[session,key]}=bridge().descriptors[0]
  assert.equal(session.lookup,"workspaceFileScope")
  assert.throws(()=>key.codec.create().parse(["12.1"]))
  assert.throws(()=>key.codec.create().parse("x".repeat(257)))
})
test("Excel 地址、边界与选择性引用",()=>{
  assert.equal(columnName(16384),"XFD")
  assert.deepEqual(cellBounds("Z1:AB12"),{x:26,y:1,u:28,v:12})
  for(const bad of ["XFE1","A0","B1:A2","A1:A2:A3","A1048577"])assert.throws(()=>cellBounds(bad))
  const note={no:1,rev:1,kind:"cells",origin:"upload",message:2,slot:0,file:"测试.xlsx",loc:"预算 D3",text:"12",headers:"D1 实际",formulas:"D3 =SUM(D2:D2)"}
  assert.doesNotMatch(serialize(note),/实际|SUM/)
  assert.match(serialize({...note,includeFormula:true,includeHeaders:true}),/D1 实际[\s\S]+SUM/)
  assert.match(serialize(note),/第 2 条消息 · 附件 1/)
})

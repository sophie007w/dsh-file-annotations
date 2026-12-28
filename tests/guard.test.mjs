import test from "node:test"
import assert from "node:assert/strict"
import {readFileSync} from "node:fs"
import {runInNewContext} from "node:vm"
import {fileStamp,serialize,readQuote} from "../src/logic.js"

// Exercise the actual guarded write against a disposable host. No submit callback is provided.
function setup(){
  const calls=[],state={rev:2,selected:false,busy:false,decline:false,visible:true}
  const chat={key:"session-A",button:{closest:()=>({querySelectorAll:()=>[]})},sync(){},records:new Map(),
    live:{current:{input:{phase:"plain",attachmentIds:["original"]},actions:{
      captureInsertion(){return {start:0,end:state.selected?4:0,draftRev:state.rev}},
      insertQuote(text){calls.push(text);return !state.decline}
    }}}}
  const env={views:new Set([chat]),popup:{},unfinished:new Map(),fileStamp,serialize,readQuote,
    active:()=>state.visible,guard:()=>{if(!state.visible)throw Error("已切换")},
    check:async()=>{if(state.busy)throw Error("版本变化")},
    addCrops:(_,pics)=>{if(state.noImages)throw Error("附图失败");return pics.map(()=>"new")},
    detach:(_,ids)=>calls.push(...ids),dismiss(){},requestAnimationFrame:cb=>cb()}
  runInNewContext(readFileSync(new URL("../src/dock.js",import.meta.url),"utf8"),env)
  const n={file:"sample.pdf",kind:"region",page:"1",rect:[0,0,.5,.5],comment:"检查",version:"v1",loc:"第 1 页",text:"框选区域",withImage:true,image:"sample"}
  return {calls,state,chat,write:()=>env.commit(chat,n)}
}
test("输入框选区、版本变化、上传失败均不覆盖原输入",async()=>{
  for(const cause of ["selected","busy","noImages"]){
    const {calls,state,write}=setup()
    state[cause]=true
    await assert.rejects(write())
    assert.deepEqual(calls,[])
  }
})
test("切换会话或编辑途中，延迟结果不能写入新输入框",async()=>{
  for(const field of ["visible","rev"]){
    const {calls,state,write}=setup()
    const pending=write()
    state[field]=field==="rev"?3:false
    await assert.rejects(pending)
    assert.equal(calls.length,0)
  }
})
test("文字写入被拒只撤回新增配图，保留原附件，允许手动重试",async()=>{
  const {calls,state,chat,write}=setup()
  state.decline=true
  await assert.rejects(write())
  assert.equal(calls[1],"new")
  assert.deepEqual(chat.live.current.input.attachmentIds,["original"])
  state.decline=false
  await write()
  assert.equal(chat.records.size,1)
})
test("同一批注连续确认 10 次只插入一次",async()=>{
  const {calls,write}=setup()
  await Promise.all(Array.from({length:10},write))
  assert.equal(calls.length,1)
})

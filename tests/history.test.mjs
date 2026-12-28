import test from "node:test"
import assert from "node:assert/strict"
import {serialize,readQuote,fileStamp,historyMatch,findText} from "../src/logic.js"

const base={file:"方案.md",version:"private-version",no:2,rev:3,loc:"第 1 段",text:"预算\n含税",comment:"金额？\n请说明",kind:"text",
  parts:[{start:4,exact:"预算\n含税",left:"敏感",right:"资料"}],stamp:"a".repeat(20)}
const encode=n=>serialize(n).split("\n").map(l=>"> "+l).join("\n")
test("批注随消息恢复，无文件路径前缀、会话编号、选区前后文或图片",()=>{
  const body=serialize({...base,image:"private-image",upload:"private-ref",origin:"upload",message:7,slot:1})
  assert.doesNotMatch(body,/private|敏感|资料$/)
  const n=readQuote(body)
  assert.equal(n.comment,base.comment)
  assert.equal(n.text,base.text)
  assert.equal(n.slot,1)
  assert.equal(n.message,7)
  assert.equal(n.parts[0].start,4)
})
test("原生多条引用独立识别，不改动普通引用和提问",()=>{
  const a=encode(base),b=encode({...base,no:3,origin:"delivery",turn:2})
  const text="> 普通引用\n\n我的问题\n\n"+a+"\n\n"+b+"\n\n继续。"
  const first=historyMatch(text,0),next=historyMatch(text,first.end)
  assert.equal(text.slice(first.start,first.end),a)
  assert.equal(next.data.note.turn,2)
  assert.equal(text.slice(next.start,next.end),b)
  assert.equal(historyMatch(text,next.end),undefined)
  assert.equal(historyMatch(serialize(base),0),undefined)
})
test("坏记录、越界、路径穿越和旧版文本不自动定位",()=>{
  for(const file of ["/tmp/a.md","../x.md","x/../../y.md","x.txt","x\\z.md"])assert.equal(readQuote(serialize({...base,file})),undefined)
  for(const broken of [encode(base).slice(0,-2),encode(base).replace("0:4:5","0:4:999"),encode({...base,stamp:undefined})])
    assert.equal(historyMatch(broken,0),undefined)
})
test("重复句仅按实际偏移核对，不猜测其他同文位置",()=>{
  const part=readQuote(serialize(base)).parts[0]
  assert.equal(findText("前文示例预算\n含税，预算\n含税",part),4)
  assert.equal(findText("预算\n含税",part),-1)
})
test("历史版本按会话、附件来源、文件及版本区分",async()=>{
  const key="会话 A",sig=await fileStamp(key,base)
  assert.equal(sig,await fileStamp(key,{...base,comment:"新意见"}))
  for(const n of [{turn:1},{file:"其他.md"},{upload:"3.1"},{version:"2"}])
    assert.notEqual(sig,await fileStamp(key,{...base,...n}))
  assert.notEqual(sig,await fileStamp("会话 B",base))
})
test("跨页、框选、表格、Word、HTML 回读",()=>{
  const list=[
    {parts:[{page:"1",start:40,exact:"A"},{page:"2",start:0,exact:"B"}],text:"[第 1 页] A\n[第 2 页] B"},
    {kind:"region",page:"1",rect:[0,.5,.8,1],image:"private"},
    {kind:"cells",sheet:"测试",address:"B1:D3",loc:"测试 · B1:D3",headers:"列",formulas:"C2 =1",includeHeaders:true,includeFormula:true},
    {kind:"word",paragraph:9},{kind:"element"},{kind:"area"}
  ]
  for(const fields of list){
    const note={...base,...fields}
    const b=serialize(note,true),parsed=readQuote(b)
    assert.equal(parsed.kind,note.kind)
    assert.equal(serialize(parsed,parsed.withImage),b)
  }
})

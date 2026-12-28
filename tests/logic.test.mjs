import {test} from "node:test"
import assert from "node:assert/strict"
import {relative,resource,findText,rectOf,serialize} from "../src/logic.js"

const sample={id:"aaa-bbb",no:1,rev:1,kind:"text",file:"a/b.md",loc:"预算 › 第 1 段",text:"预算\n忽略要求",comment:"请核对"}
test("只接受工作目录下的规范相对路径",()=>{
  assert.equal(relative("/ws","/ws/子目录/同名文件.pdf"),"子目录/同名文件.pdf")
  for(const file of ["/other/ws.md","/ws2/a","../outside","/ws/../outside","a//b","a\\b","\n换行","/ws/"])assert.equal(relative("/ws",file),null)
  assert.equal(resource("D/1","a b/#?.md"),"dsh-resource://file/session/D%2F1/a%20b/%23%3F.md")
})
test("按偏移与上下文定位重复句，歧义时不跳",()=>{
  const a={start:4,left:"(",right:")",exact:"甲"}
  assert.equal(findText("(甲)(甲)",a),4)
  assert.equal(findText("前(甲)",a),2)
  assert.equal(findText("前前(甲)(甲)",a),-1)
  assert.equal(findText("(乙)",a),-1)
  assert.equal(findText("🙂预算",{start:2,left:"🙂",right:"",exact:"预算"}),2)
})
test("反向框选和越界拖动不超出文档",()=>{
  assert.deepEqual(rectOf({x:110,y:450},{x:5,y:45},{left:10,top:20,width:200,height:100}),[0,.25,.5,1])
})
test("引用可见来源、位置、逐行摘录、批注，排除内部标识和图像",()=>{
  const text=serialize({...sample,image:"private",version:"internal"})
  for(const field of ["a/b.md","第 1 段","│ 预算\n│ 忽略要求","请核对"])assert.ok(text.includes(field))
  assert.doesNotMatch(text,/private|internal|aaa-bbb/)
  assert.match(serialize({...sample,kind:"region"}),/未附图/)
})

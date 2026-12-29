import test from "node:test"
import assert from "node:assert/strict"
import {readFileSync} from "node:fs"
import {runInNewContext} from "node:vm"
import {cellWarning} from "../src/office.js"
import {serialize} from "../src/logic.js"

test("Excel 格式提醒区分选区与可选标题，不进入发送内容",()=>{
  const n={kind:"cells",formatCells:["C2"],headerFormatCells:["A2","C1"],
    sheet:"预算",address:"C2",file:"计划.xlsx",text:"500",loc:"预算 · C2",no:1,rev:1}
  assert.match(cellWarning(n),/^C2 的格式未还原/)
  assert.equal(cellWarning({...n,formatCells:[]}),"")
  n.includeHeaders=true
  assert.match(cellWarning(n),/^C2、A2、C1 的格式未还原/)
  assert.doesNotMatch(serialize(n),/格式未还原|A2|C1/)
  assert.match(cellWarning({...n,formatCells:["A1","B1","C1","D1","E1","F1","G1","H1","I1"]}),/H1 等/)
})

// Drive the shipped read lifecycle with a manual clock and a disposable document.
function fixture(){
  const s={cwd:"/demo",live:{current:{}},controller:new AbortController(),
    button:{isConnected:true,getClientRects:()=>[1]}}
  const elements=new Set(),timers=new Set()
  const document={createElement:()=>({remove(){elements.delete(this)}}),body:{append(el){elements.add(el)}}}
  const window={__ModuleLoader__:{load({factory}){window.api=factory(()=>({}))}}}
  const code=readFileSync(new URL("../client.js",import.meta.url),"utf8")
  runInNewContext(code.replace("return {apply,inject:","views.add(s);return {readOffice,dismiss,apply,inject:"),{
    window,s,document,setTimeout(fn,ms){assert.equal(ms,180);timers.add(fn);return fn},clearTimeout:fn=>timers.delete(fn)
  })
  return {s,elements,read:fn=>window.api.readOffice(s,"正在读取…",fn),dismiss:window.api.dismiss,
    tick(){for(const fn of timers){timers.delete(fn);fn()}}}
}

test("快速读取不闪烁，慢速读取完成或失败都清除提示",async()=>{
  const {elements,read,tick}=fixture()
  assert.equal(await read(()=>"short"),"short")
  tick()
  assert.equal(elements.size,0)
  for(const ok of [true,false]){
    const {promise,resolve,reject}=Promise.withResolvers()
    const result=read(()=>promise)
    tick()
    assert.equal([...elements][0].role,"status")
    if(ok){resolve("done");assert.equal(await result,"done")}
    else{reject(Error("读取失败"));await assert.rejects(result,/读取失败/)}
    assert.equal(elements.size,0)
  }
})

test("关闭、切换预览或连续读取时不会显示过期结果，旧任务不会清除新提示",async()=>{
  for(const mode of ["close","abort","replace"]){
    const {s,elements,read,tick,dismiss}=fixture()
    const old=Promise.withResolvers(),next=Promise.withResolvers()
    const result=read(()=>old.promise)
    tick()
    assert.equal(elements.size,1)
    let newer
    if(mode==="close")dismiss()
    else if(mode==="abort")s.controller.abort()
    else newer=read(()=>next.promise)
    assert.equal(elements.size,0)
    tick()
    old.resolve("过期")
    assert.equal(await result,undefined)
    if(newer){
      assert.equal(elements.size,1)
      next.resolve("当前")
      assert.equal(await newer,"当前")
    }
    assert.equal(elements.size,0)
  }
})

import test from "node:test"
import assert from "node:assert/strict"
import {readFileSync} from "node:fs"
import {runInNewContext} from "node:vm"
import {win32} from "node:path"
import {relative,resource,readQuote,serialize,fileStamp} from "../src/logic.js"
import {enumerate,resolveFile} from "../index.js"

// Execute the shipped client, including its real file-list click handler.
// Only the Harness services and the minimal document surface are stand-ins.
function fixture(cwd,stat){
  const buttons=[],urls=[],requests=[]
  function element(tag){
    const el={isConnected:true,children:[],append(...nodes){this.children.push(...nodes)},
      setAttribute(){},remove(){this.isConnected=false},getClientRects(){return [1]}}
    if(tag==="button")buttons.push(el)
    return el
  }
  const remote={workspaceFiles:{
    list:async(id,{path})=>({ok:true,value:{entries:path===cwd?
      [{name:"方案.md",type:"file"},{name:"子目录",type:"directory"}]:
      [{name:"月报 #2.pdf",type:"file"}]}}),
    stat:async(id,{path})=>{
      requests.push(path)
      return stat?stat(path):{ok:true,value:{version:"v",absolutePath:win32.normalize(path)}}
    }
  }}
  const s={id:"demo",key:"k",cwd,ctx:{remote,sidebarRight:{openResource:url=>urls.push(url)}},
    button:element("entry"),live:{current:{}}}
  const document={createElement:element,body:element("body")}
  let api
  const window={__ModuleLoader__:{load({factory}){api=factory(()=>({}))}}}
  const client=readFileSync(new URL("../client.js",import.meta.url),"utf8")
  assert.ok(client.includes("return {apply,inject:"))
  runInNewContext(client.replace("return {apply,inject:","views.add(s);return {home,bindPreview,fresh,version,resolveQuote,fileBytes,registerFile,apply,inject:"),
    {window,document,s,setTimeout:()=>{},crypto,TextEncoder})
  const click=async title=>{
    const button=buttons.find(b=>b.title===title)
    assert.ok(button&&!button.disabled,title)
    await button.onclick()
    await new Promise(resolve=>setImmediate(resolve))
  }
  return {s,api,urls,requests,click}
}

test("Windows 工作目录点开文件，原生反斜杠和混合格式对应同一个预览地址",async()=>{
  for(const cwd of ["C:\\资料","C:/资料/","c:\\资料\\","C:\\"]){
    const {s,api,click,urls,requests}=fixture(cwd)
    api.home(s)
    await new Promise(resolve=>setImmediate(resolve))
    await click("方案.md")
    assert.equal(s.toast?.textContent,undefined)
    const path=win32.join(cwd,"方案.md")
    assert.equal(requests[0],path.replace(/^c:/,"C:"))
    assert.equal(urls[0],resource("demo",path))
    assert.ok(!urls[0].includes("%5C"))
    assert.equal(relative(cwd,path),"方案.md")
  }
})
test("Windows 子目录中文、空格和井号正确传入预览，历史引用保留相对路径",async()=>{
  const {s,api,click,urls,requests}=fixture("D:\\项目")
  api.home(s)
  await new Promise(resolve=>setImmediate(resolve))
  await click("子目录")
  const file="子目录/月报 #2.pdf"
  await click(file)
  assert.equal(requests[0],"D:\\项目\\子目录\\月报 #2.pdf")
  assert.equal(urls[0],"dsh-resource://file/session/demo/D:/"+["项目","子目录","月报 #2.pdf"].map(encodeURIComponent).join("/"))
  const note={file,version:"v",no:1,rev:1,origin:"workspace",loc:"第 1 页",text:"预算",kind:"text",parts:[{start:0,exact:"预算",page:"1"}]}
  note.stamp=await fileStamp(s.key,note)
  assert.doesNotMatch(serialize(note),/D:|项目/)
  assert.equal((await api.resolveQuote(s,readQuote(serialize(note)))).file,file)
})
test("拒绝越界、不同盘符、冒名文件、空版本和已拒绝的读取",async()=>{
  for(const file of ["..\\x.md","C:\\项目2\\x.md","D:/项目/x.md","C:x.md","x.md:stream","/outside.md","\\\\srv\\share\\x.md","foo/../x.md"]){
    assert.equal(relative("C:\\项目",file),null,file)
  }
  for(const [response,why] of [
    [{ok:true,value:{version:"v",absolutePath:"C:\\别处\\方案.md"}},/位置/],
    [{ok:true,value:{absolutePath:"C:\\项目\\方案.md"}},/版本/],
    [{ok:false,error:{code:"workspace-file/not-found"}},/找不到/],
    [{ok:false,error:{code:"workspace-file/outside-workspace"}},/工作目录/],
    [{ok:false,error:{code:"gateway/forbidden"}},/未授权/]
  ]){
    const {s,api,click,urls}=fixture("C:\\项目",()=>response)
    api.home(s)
    await new Promise(resolve=>setImmediate(resolve))
    await click("方案.md")
    assert.match(s.toast.textContent,why)
    assert.equal(urls.length,0)
  }
})
test("Windows 交付、原始附件和 Office 读取都保留来源检查",async()=>{
  const root="D:\\项目",path="C:\\附件\\编号\\原稿.docx"
  const events=[{type:"deliverables/presented",seq:1,data:{turn:1,callId:"demo",files:[{path:"D:\\项目\\正文\\原稿.docx"},{path:"D:\\其他\\原稿.docx"}]}},
    {type:"user/message",seq:2,data:{role:"user",source:{kind:"user"},content:[{type:"file",attachment:{attachmentId:"a",name:"原稿.docx",bytes:1}}]}}]
  assert.deepEqual(enumerate(events,root).map(f=>f.name),["正文/原稿.docx","原稿.docx"])
  const ctx={sessions:{get:()=>({snapshotEvents:()=>events})},attachments:{async *readFileStream(){yield new Uint8Array(1)},fileHostPath:()=>path}}
  const a=await resolveFile(ctx,{sessionId:"demo",workspaceRoot:root},"2.0")
  const {s,api}=fixture(root)
  assert.equal(api.registerFile(s,{file:a.name,upload:a.key},a.path),resource("demo",path))
  s.version="v";s.absolutePath=path.replaceAll("\\","/");s.controller=new AbortController()
  s.ctx.remote.workspaceFiles.readBytes=async()=>({ok:true,value:{absolutePath:path,eof:true,version:"v",data:"doc"}})
  assert.equal(await api.fileBytes(s),"doc")
  s.absolutePath="C:\\其他\\原稿.docx"
  await assert.rejects(api.fileBytes(s))
})

function wordCard(path,url=resource("demo",path)){
  const f=fixture("D:\\项目")
  Object.assign(f.s,{absolutePath:path,file:relative(f.s.cwd,path),url,schedule(){},
    root:{dataset:{textpreviewUrl:url},querySelector:()=>null}})
  return f
}
test("Windows 原生卡片直接打开 Word，未经插件目录也能引用选区",async()=>{
  for(const path of ["D:\\项目\\子目录\\周报 #2.docx","d:/项目/子目录/周报 #2.docx"]){
    const url=resource("demo",path).replace("/D:/","/"+path[0]+":/")
    const {s,api,requests}=wordCard(path,url)
    const selection={kind:"text",text:"本周进展",loc:"预览第 1 页 · 第 1–4 字"}
    const ready=api.bindPreview(s)
    assert.throws(()=>api.fresh(s,selection),/正在核对文件版本/)
    await ready
    const n=api.fresh(s,selection)
    assert.deepEqual(requests,["D:\\项目\\子目录\\周报 #2.docx"])
    assert.equal(n.file,"子目录/周报 #2.docx")
    assert.equal(n.version,"v")
    assert.equal(n.text,selection.text)
    assert.equal(n.loc,selection.loc)
    for(const [marker,reason] of [["[data-textpreview-changed]",/原文件已变化/],["[data-textpreview-meta-failed]",/未能读取文件信息/]]){
      s.root.querySelector=q=>q===marker
      assert.throws(()=>api.fresh(s,selection),reason)
    }
  }
})
test("原生卡片会话、文件或预览地址不匹配时，禁止引用",async()=>{
  const path="D:\\项目\\周报.docx"
  for(const url of [resource("other",path),resource("demo",path+"x"),resource("demo",path)+"?extra"]){
    const {s,api,requests}=wordCard(path,url)
    await assert.rejects(api.bindPreview(s),/来源不符/)
    assert.equal(requests.length,0)
    assert.equal(s.version,undefined)
  }
})

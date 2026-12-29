import {openNative} from "./native.mjs"
import assert from "node:assert/strict"

// Disposable, empty session only. No submit actions.
export async function p0(p,shot=async()=>{}){
  const wait=(ms=145)=>p.waitForTimeout(ms)
  const tap=async sel=>{await p.locator(sel).first().click();await wait()}
  const press=async text=>{await p.getByRole("button",{name:text,exact:true}).first().click();await wait()}
  const chips=p.locator("[data-composer-quote]"),draft=p.locator("[data-composer-input]")
  const question="请逐条解释这些问题，先别修改文件。"
  await draft.fill(question)
  await p.locator("input[type=file]").last().setInputFiles({name:"补充说明.md",mimeType:"text/markdown",buffer:Buffer.from("sample")})
  await openNative(p,"proposal.md")
  await p.locator("[data-document-markdown] p").first().waitFor()
  await wait(450)
  const comments=["推广包含哪些渠道？","预算由谁确认？","原意见待改","移出的意见","这部分如何验收？"]
  for(const [i,needle] of ["本次推广","预算上限","30 万元","主要","用于推广"].entries()){
    await p.locator("[data-document-markdown] p").first().evaluate((el,needle)=>{
      const text=el.firstChild,start=text.data.indexOf(needle)
      const r=new Range();r.setStart(text,start);r.setEnd(text,start+needle.length)
      const sel=getSelection();sel.removeAllRanges();sel.addRange(r)
      el.dispatchEvent(new MouseEvent("mouseup",{bubbles:true}))
    },needle)
    await press("写批注")
    await p.locator(".dfa-input").last().fill(comments[i])
    if(i===0)await p.locator(".dfa-input").last().press("Control+Enter")
    else await press("引用到对话")
    await chips.nth(i).waitFor()
  }
  assert.equal(await p.locator(".dfa-tray").count(),0)
  assert.equal(await chips.count(),5)
  await chips.filter({hasText:comments[2]}).click()
  await p.locator(".dfa-input").last().fill("30 万元含税吗？")
  await press("更新批注")
  await chips.filter({hasText:"30 万元含税吗？"}).waitFor()
  const fourth=chips.filter({hasText:comments[3]})
  await fourth.hover()
  await fourth.locator("button").click()
  await wait(350)
  assert.equal(await chips.count(),4)
  assert.equal(await p.locator(".dfa-pin").count(),4)
  assert.deepEqual(await chips.evaluateAll(nodes=>nodes.map(n=>n.querySelector("[data-quote-preview-text]").firstChild.textContent.slice(0,2))),["#1","#2","#3","#5"])
  await p.mouse.move(12,12);await wait(460)
  await shot("direct")
  await chips.filter({hasText:"30 万元含税吗？"}).click()
  await press("定位原文")
  await p.locator(".dfa-toast").filter({hasText:"#3"}).waitFor()
  await tap("[data-dfa=chat]");await press("引用预览")
  const body=await p.locator(".dfa-full").innerText()
  for(const t of [question,comments[0],comments[1],"30 万元含税吗？",comments[4]])assert.ok(body.includes(t),t)
  assert.doesNotMatch(body,/原意见|移出的意见|#4 ·|\/private\//)
  assert.match(await p.locator(".dfa-panel").innerText(),/1 个附件/)
  await tap(".dfa-close")
  assert.ok(await p.getByText("补充说明.md",{exact:true}).first().isVisible())
  console.log("PASS direct input, edit #3, remove #4, jump, keep text and attachment")
}

import {openNative} from "./native.mjs"
import assert from "node:assert/strict"
export async function pictures(p,shot=async()=>{}){
  const wait=(ms=180)=>p.waitForTimeout(ms)
  const tap=async s=>{await p.locator(s).first().click();await wait()}
  const press=async text=>{await p.getByRole("button",{name:text,exact:true}).first().click();await wait()}
  const verify=async total=>{
    await tap("[data-dfa=chat]");await press("引用预览")
    assert.ok((await p.locator(".dfa-panel").innerText()).includes(total+" 个附件"))
    await tap(".dfa-close")
  }
  await p.locator("[data-composer-input]").fill("请检查这两处。")
  await p.locator("input[type=file]").last().setInputFiles({name:"保留.md",mimeType:"text/markdown",buffer:Buffer.from("sample")})
  await openNative(p,"test.pdf")
  const canvas=p.locator("[data-pdf-preview] canvas").first()
  await canvas.waitFor({timeout:16000});await wait(420)
  for(const [i,comment] of ["核对目标值","检查差异"].entries()){
    await tap("[data-dfa=doc]:visible");await press("框选区域")
    const b=await canvas.boundingBox()
    await p.mouse.move(b.x+b.width*(.06+i*.25),b.y+b.height*.09)
    await p.mouse.down()
    await p.mouse.move(b.x+b.width*(.31+i*.25),b.y+b.height*.16,{steps:6})
    await p.mouse.up()
    await p.locator(".dfa-input").last().fill(comment)
    const attach=p.locator(".dfa-panel label input")
    assert.equal(await attach.isChecked(),false)
    if(i===0)await attach.check()
    await press("引用到对话")
    await p.locator("[data-composer-quote]").nth(i).waitFor()
  }
  await verify(2)
  const quote=p.locator("[data-composer-quote]").filter({hasText:"核对目标值"})
  assert.match(await quote.textContent(),/对应图片/)
  assert.match(await p.locator("[data-composer-quote]").filter({hasText:"检查差异"}).textContent(),/未附图/)
  await quote.click()
  await press("取消")
  await verify(2)
  await quote.hover()
  await quote.locator("button").click()
  // Let the native hover card over the next quote close before opening the toolbar.
  await p.mouse.move(30,30)
  await wait(420)
  await verify(1)
  assert.ok(await p.getByText("保留.md",{exact:true}).first().isVisible())
  console.log("PASS direct image opt-in and associated removal, original kept")
}

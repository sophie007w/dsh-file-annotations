import {openNative} from "./native.mjs"
import assert from "node:assert/strict"
export async function edge(p){
  const wait=(ms=230)=>p.waitForTimeout(ms)
  const click=async s=>{await p.locator(s).first().click();await wait()}
  const press=async name=>{await p.getByRole("button",{name,exact:true}).first().click();await wait()}
  await openNative(p,"edge.xlsx")
  await p.locator(".fortune-name-box").waitFor({timeout:14000});await wait(500)
  const box=await p.locator('[data-excel-preview] canvas').first().boundingBox()
  await p.mouse.move(box.x+30,box.y+52);await p.mouse.down()
  await p.mouse.move(box.x+238,box.y+104,{steps:9});await p.mouse.up();await wait()
  await click('[data-dfa=doc]:visible');await press("批注选中单元格")
  const values=await p.locator(".dfa-input").first().inputValue()
  assert.match(values,/0008\t25%\t10\t\[未保存计算结果\]/)
  assert.match(values,/合计\t\t\t#N\/A/)
  assert.doesNotMatch(values,/隐藏资料|99999/)
  const boxes=p.locator(".dfa-panel input[type=checkbox]")
  assert.equal(await boxes.count(),2)
  assert.equal(await boxes.first().isChecked(),false);assert.equal(await boxes.last().isChecked(),false)
  await p.locator(".dfa-input").last().fill("检查明细")
  await press("引用到对话")
  const chip=p.locator("[data-composer-quote]").first()
  assert.doesNotMatch(await chip.textContent(),/A1 项目|SUM|隐藏资料|99999/)
  await chip.click();await boxes.first().check();await boxes.last().check()
  await press("更新批注")
  assert.match(await chip.textContent(),/A1 项目[\s\S]*SUM\(C2:C3\)/)
  console.log("PASS hidden values, merged range, percent, errors, opt-in headers and formula")
}

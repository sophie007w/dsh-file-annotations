import assert from "node:assert/strict"
import {openNative} from "./native.mjs"

export async function feedback(p,shot){
  const click=async name=>p.getByRole("button",{name,exact:true}).first().click()
  const doc=()=>p.locator("[data-dfa=doc]:visible").first().click()
  const chat=p.locator("[data-dfa=chat]").first()
  await chat.click()
  const panel=p.locator(".dfa-panel")
  assert.deepEqual(await panel.locator(".dfa-row").nth(1).getByRole("button").allTextContents(),["对话文件","本次引用","引用预览"])
  await p.mouse.click(15,15)
  assert.equal(await panel.count(),0)
  await openNative(p,"proposal.md")
  const para=p.locator("[data-document-markdown] p").first()
  await para.waitFor()
  const offer=p.getByRole("toolbar",{name:"所选文字"})
  await p.locator("[data-dfa=doc]:visible").first().press("Enter")
  await p.getByRole("button",{name:"键盘选文"}).press("Enter")
  await panel.locator("select").press("ArrowDown")
  await p.keyboard.press("Tab")
  assert.match(await panel.locator("textarea:focus").inputValue({timeout:3000}),/^本次推广/)
  await p.keyboard.down("Shift")
  for(let i=0;i<4;i++)await p.keyboard.press("ArrowRight")
  await p.keyboard.up("Shift")
  await p.keyboard.press("Tab")
  await p.keyboard.press("Tab")
  await p.keyboard.press("Enter")
  await panel.locator("textarea").last().fill("纯键盘批注")
  await p.keyboard.press("Control+Enter")
  const chips=p.locator("[data-composer-quote]")
  await chips.first().waitFor({timeout:3500})
  assert.match(await chips.first().textContent(),/本次推广/)
  await p.locator(".dfa-toast").filter({hasText:"已加入对话"}).waitFor({timeout:2500})
  await para.evaluate(el=>{
    const r=new Range();r.selectNodeContents(el)
    const sel=getSelection();sel.removeAllRanges();sel.addRange(r)

  })
  await p.keyboard.press("Shift")
  await offer.waitFor({timeout:3000})
  await p.keyboard.press("Alt+Enter")
  await offer.locator("button:focus").waitFor({timeout:3000})
  // A known blank target avoids accidentally hitting a real control at high DPI.
  await p.evaluate(()=>{
    const blank=document.createElement("div")
    blank.id="test-blank"
    blank.style="position:fixed;top:50%;left:0;width:20px;height:20px;z-index:200000"
    document.body.append(blank)
  })
  await p.locator("#test-blank").click()
  await p.locator("[data-dfa=doc]:focus").waitFor({timeout:2000})
  await p.locator("#test-blank").evaluate(el=>el.remove())
  assert.equal(await offer.count(),0)
  for(const target of ["escape","input"]){
    await para.evaluate(el=>{
      const r=new Range();r.selectNodeContents(el)
      const sel=getSelection();sel.removeAllRanges();sel.addRange(r)
    })
    await p.keyboard.press("Alt+Enter")
    await offer.locator("button:focus").waitFor({timeout:3000})
    if(target==="escape"){
      await p.keyboard.press("Escape")
      await p.locator("[data-dfa=doc]:focus").waitFor({timeout:2000})
    }else{
      await p.locator("[data-composer-input]:visible").first().click()
      await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>resolve())))
      assert.ok(await p.locator("[data-composer-input]:focus-within").count())
    }
    assert.equal(await offer.count(),0)
  }
  console.log("PASS three tabs, keyboard selection, quote confirmation, outside dismissal")
  for(const [file,date] of [["format.xlsx","1902-09-26"],["mac.xlsx","1906-09-27"],["shared.xlsx","1902-09-26"]]){
    await openNative(p,file)
    await p.locator(".fortune-name-box:visible").first().waitFor({timeout:18000})
    await p.waitForTimeout(500)
    const b=await p.locator("[data-excel-preview] canvas:visible").first().boundingBox()
    await p.mouse.move(b.x+28,b.y+31);await p.mouse.down()
    await p.mouse.move(b.x+310,b.y+31,{steps:12});await p.mouse.up()
    await doc();await click("批注选中单元格")
    const v=await panel.locator(".dfa-input").first().inputValue({timeout:6000})
    assert.equal(v,[file==="shared.xlsx"?"目标金额":"1,000.75 USD","1001 days",date+" 18:00","18:00","1000.75"].join("\t"))
    assert.match(await panel.innerText(),/E1 的格式未还原/)
    if(file==="shared.xlsx")await shot()
    if(file==="format.xlsx"){
      await click("引用到对话")
      const chip=chips.filter({hasText:file}).first()
      await chip.waitFor()
      assert.doesNotMatch(await chip.textContent(),/格式未还原/)
      await chip.click()
      await panel.locator("textarea").last().fill("请核对这笔金额")
      await click("更新批注")
      await chat.click();await click("引用预览")
      const warning=panel.locator(".dfa-warn")
      await warning.filter({hasText:/#2 · format.xlsx .*E1 的格式未还原/}).waitFor({timeout:4000})
      assert.doesNotMatch(await panel.locator(".dfa-full").innerText(),/格式未还原/)
      await p.keyboard.press("Escape")
      await chip.hover();await chip.locator("button").first().click()
      await chat.click();await click("引用预览")
      assert.doesNotMatch(await panel.innerText(),/格式未还原/)
      console.log("PASS Excel preview warning after edit, omitted from quote, removed with quote")
    }
    await p.keyboard.press("Escape")
    console.log("PASS",file)
  }
}

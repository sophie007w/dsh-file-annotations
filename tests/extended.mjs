import assert from "node:assert/strict"
export async function extended(p){
  const wait=(t=300)=>p.waitForTimeout(t)
  const tap=async sel=>{await p.locator(sel).first().click();await wait()}
  const click=async text=>{await p.getByRole("button",{name:text,exact:true}).first().click();await wait()}
  const open=async f=>{await tap("[data-dfa=chat]");await tap('.dfa-file[title="'+f+'"]');await wait(500)}
  const save=async comment=>{await p.locator(".dfa-input").last().fill(comment);await click("引用到对话")}
  const draft=async()=>{
    await tap("[data-dfa=chat]");await click("引用预览")
    const t=await p.locator(".dfa-panel").innerText()
    await tap(".dfa-close")
    return t
  }
  await tap('[data-message-attachments] > span[title="proposal.md"]')
  await p.locator("[data-document-markdown] p").first().waitFor({timeout:8000})
  const original=p.locator("[data-document-markdown] p").first()
  assert.match(await original.innerText(),/68 万元/)
  await original.evaluate(el=>{
    const r=new Range();r.selectNodeContents(el.firstChild)
    window.getSelection().removeAllRanges();window.getSelection().addRange(r)
    el.dispatchEvent(new MouseEvent("mouseup",{bubbles:true}))
  })
  await click("写批注");await save("核对上传的版本")
  const first=await draft()
  assert.match(first,/我上传的/)
  assert.match(first,/68 万元/)
  assert.doesNotMatch(first,/\/private\/|\.dsh\/|attachments\/v/)
  await open("proposal.md")
  assert.match(await p.locator("[data-document-markdown] p:visible").innerText(),/30 万元/)
  assert.equal(await p.locator(".dfa-pin:visible").count(),0)
  await tap("[data-composer-quote]");await click("定位原文")
  await p.locator(".dfa-pin:visible").first().waitFor()
  assert.match(await p.locator("[data-document-markdown] p:visible").innerText(),/68 万元/)
  console.log("PASS message card, same-name distinction, private path suppression, jump")
  await open("plan.docx")
  await p.locator("[data-pdf-preview] [data-page-number] canvas").first().waitFor({timeout:16000})
  await tap("[data-dfa=doc]:visible")
  await click("按 Word 原文批注")
  await tap('[data-paragraph="1"]')
  await save("按原件校对")
  assert.match(await draft(),/本次推广的预算上限为 30 万元/)
  console.log("PASS Word original XML text")
  const c=await p.locator("[data-pdf-preview] [data-page-number] canvas").first().boundingBox()
  await tap("[data-dfa=doc]:visible");await click("框选区域")
  await p.mouse.move(c.x+c.width*.1,c.y+c.height*.15)
  await p.mouse.down();await p.mouse.move(c.x+c.width*.8,c.y+c.height*.35,{steps:6})
  await p.mouse.up()
  await tap(".dfa-panel label input");await save("附图审阅");await wait(1000)
  const t=await draft()
  assert.match(t,/对应图片/)
  assert.match(t,/1 个附件/)
  console.log("PASS cropped PNG plus reference")
}

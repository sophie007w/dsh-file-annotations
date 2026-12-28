import assert from "node:assert/strict"

// Start with a fresh browser and persisted synthetic messages only, with the fixture writer disabled.
export async function history(p,shot=async()=>{}){
  const cards=p.locator(".dfa-history")
  await cards.nth(7).waitFor({timeout:8500})
  const wait=ms=>p.waitForTimeout(ms)
  const open=async (i,sel)=>{
    await cards.nth(i).click()
    await p.locator(sel).first().waitFor({timeout:16000})
    await wait(580)
  }
  await open(0,'.dfa-flash')
  const aligned=await p.evaluate(()=>{
    const e=document.querySelector("[data-document-markdown] p"),x=e.firstChild
    const r=new Range(),i=x.data.indexOf("30 万元")
    r.setStart(x,i);r.setEnd(x,i+5)
    const target=r.getBoundingClientRect(),actual=document.querySelector(".dfa-flash").getBoundingClientRect()
    return [actual.left-target.left,actual.top-target.top,actual.width-target.width]
  })
  assert.ok(aligned.every(d=>Math.abs(d)<2),"highlighter delta "+aligned)
  await shot("history")
  await p.locator(".dfa-flash").first().waitFor({state:"hidden",timeout:5500})
  console.log("PASS Markdown exact range and temporary highlight")
  await open(2,'[data-textpreview-url*="/attachments/"]:visible')
  const md=()=>p.locator("[data-document-markdown] p:visible").innerText()
  assert.match(await md(),/68 万元/)
  await open(3,'[data-textpreview-url$="/space/proposal.md"]:visible')
  assert.match(await md(),/30 万元/)
  console.log("PASS same-name upload and delivery")
  await open(4,".dfa-flash.dfa-highlight")
  await p.locator('[data-textpreview-url$="/test.pdf"]:visible').waitFor()
  await open(5,'.dfa-quote[data-paragraph="1"]')
  await p.locator(".dfa-close").click()
  await open(6,".dfa-flash.dfa-box")
  await open(7,".dfa-grid")
  assert.match(await p.locator(".dfa-grid").innerText(),/项目/)
  assert.equal(await p.locator(".dfa-pin").count(),0)
  assert.equal(await p.locator("[data-composer-quote]").count(),0)
  assert.equal(await p.evaluate(async()=> (await indexedDB.databases()).some(db=>db.name==="dsh-file-annotations-v1")),false)
  console.log("PASS PDF, Word, PPT, Excel, no plugin database")
}

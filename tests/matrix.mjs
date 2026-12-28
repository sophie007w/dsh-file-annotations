import assert from "node:assert/strict"
// Only for a synthetic test conversation with one five-file message and one declared delivery.
export async function matrix(p){
  const delay=ms=>p.waitForTimeout(ms)
  const click=async sel=>{await p.locator(sel).first().click();await delay(220)}
  const button=async label=>{await p.getByRole("button",{name:label,exact:true}).first().click();await delay(260)}
  const files=["proposal.md","test.pdf","plan.docx","plan.pptx","money.xlsx"]
  if(await p.locator(".dfa-close").count())await click(".dfa-close")
  assert.equal(await p.locator("[data-message-attachments] > span[title]").count(),5)
  assert.equal(await p.getByText("测试对话中的五份文件",{exact:true}).count()>0,true)
  for(const origin of ["工作目录","我上传的","AI 交付"]){
    for(const f of files){
      if(origin==="我上传的")await click('[data-message-attachments] > span[title="'+f+'"]')
      else{
        await click("[data-dfa=chat]")
        if(origin==="工作目录")await click('.dfa-file[title="'+f+'"]')
        else{
          await button("对话文件")
          await p.locator(".dfa-file").filter({hasText:f}).filter({hasText:"第 1 轮"}).click()
        }
      }
      const root=p.locator('[data-textpreview-url$="/'+f+'"]:visible').first()
      await root.waitFor({timeout:12000})
      const sel=f.endsWith(".md")?"[data-document-markdown] p":f.endsWith(".xlsx")?".fortune-name-box":".textLayer span:not(:empty)"
      const content=root.locator(sel).first()
      await content.waitFor({timeout:20000})
      await delay(450)
      const address=await root.getAttribute("data-textpreview-url")
      assert.equal(address.includes("/attachments/"),origin==="我上传的")
      if(f.endsWith(".md"))assert.match(await content.innerText(),origin==="我上传的"?/68 万/:/30 万/)
      if(f.endsWith(".xlsx")){
        await click('[data-dfa=doc]:visible')
        await button("批注选中单元格")
        await p.locator(".dfa-input").first().waitFor()
        assert.equal(await p.locator(".dfa-input").first().inputValue(),"项目")
      }else{
        await content.evaluate(el=>{
          const r=new Range();r.selectNodeContents(el.firstChild)
          const s=getSelection();s.removeAllRanges();s.addRange(r)
          el.dispatchEvent(new MouseEvent("mouseup",{bubbles:true}))
        })
        await button("写批注")
      }
      const label=await p.locator(".dfa-panel .dfa-path").first().innerText()
      assert.ok(label.includes(origin),origin+" "+f+" 来源不符")
      await p.locator(".dfa-input").last().fill("请核对这份"+origin+"文件。")
      const count=await p.locator("[data-composer-quote]").count()
      await button("引用到对话")
      await p.locator("[data-composer-quote]").nth(count).waitFor()
      const chip=p.locator("[data-composer-quote]").filter({hasText:"请核对这份"+origin+"文件。"}).filter({hasText:f}).first()
      const body=await chip.textContent()
      assert.ok(!body.includes("/private/")&&!body.includes("/attachments/"))
      await chip.hover()
      await chip.locator("button").first().click()
      await delay(180)
      assert.equal(await p.locator("[data-composer-quote]").count(),count)
      console.log("PASS",origin,f)
    }
  }
}

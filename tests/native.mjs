// Select the host's workspace tab, never the plugin's attachment list.
export async function openNative(p,name){
  const sidebar=p.getByRole("button",{name:"打开右侧边栏",exact:true})
  if(await sidebar.isVisible())await sidebar.click()
  const files=p.getByText("工作区文件",{exact:true}).first()
  const tab=p.locator("[data-sidebar-right-tab]").filter({hasText:/^文件$/}).first()
  if(await files.isVisible())await files.click()
  else if(await tab.isVisible())await tab.click()
  else await p.getByRole("button",{name:"显示文件树",exact:true}).first().click()
  await p.getByRole("button",{name,exact:true}).first().click()
  await p.locator('[data-textpreview-url$="/'+name+'"]:visible').first().waitFor({timeout:12000})
  await p.waitForTimeout(350)
}

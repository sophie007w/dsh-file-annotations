// Select the host's workspace tab, never the plugin's attachment list.
export async function openNative(p,name){
  const sidebar=p.getByRole("button",{name:"打开右侧边栏",exact:true})
  if(await sidebar.isVisible())await sidebar.click()
  const files=p.getByRole("button",{name:/^工作区文件/}).first()
  const tab=p.locator("[data-sidebar-right-tab]:visible").filter({hasText:/^文件$/}).first()
  const tree=p.getByRole("button",{name:"显示文件树",exact:true}).first()
  const add=p.getByRole("button",{name:"新标签页",exact:true}).first()
  const item=p.getByRole("button",{name,exact:true}).first()
  await files.or(tab).or(tree).or(item).or(add).first().waitFor({timeout:6000})
  if(!await item.isVisible()){
    if(await files.isVisible())await files.click()
    else if(await tab.isVisible())await tab.click()
    else if(await tree.isVisible())await tree.click()
    else{
      // An attachment can be the only open tab, without a workspace tree.
      await add.click()
      await files.click({timeout:5000})
    }
  }
  await item.click({timeout:8000})
  await p.waitForFunction(file=>[...document.querySelectorAll("[data-textpreview-url]")].some(el=>{
    const url=decodeURIComponent(el.dataset.textpreviewUrl)
    return el.getClientRects().length&&url.endsWith("/"+file)&&!url.includes("/attachments/")&&
      el.querySelector("[data-textpreview-body]")&&el.querySelector("[data-dfa=doc]")
  }),name,{timeout:12000})
}

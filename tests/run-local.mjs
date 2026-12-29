// Run only against a disposable profile and synthetic fixtures. No outbound browser traffic.
import {createRequire} from "node:module"
import {readFileSync} from "node:fs"
import {flow} from "./flow.mjs"
import {edge} from "./edge.mjs"
import {history} from "./history.mjs"
import {matrix} from "./matrix.mjs"
import {p0} from "./p0.mjs"
import {pictures} from "./pictures.mjs"
import {feedback} from "./feedback.mjs"
import {extended} from "./extended.mjs"
const require=createRequire(import.meta.url)
const {chromium}=require("playwright")
const url=readFileSync("server.log","utf8").match(/http:\/\/127\.0\.0\.1:\d+[^\s]*/)?.[0]
if(!url||process.env.DSH_SYNTHETIC_ONLY!=="yes")throw Error("需要单独的本机测试配置与合成样本")
const browser=await chromium.launch({channel:"chrome",headless:true,chromiumSandbox:true})
try{
  const p=await browser.newPage({viewport:{width:1440,height:920},locale:"zh-CN"})
  await p.route("**/*",route=>{
    const u=new URL(route.request().url())
    return u.origin===new URL(url).origin||["blob:","data:"].includes(u.protocol)?route.continue():route.abort()
  })
  await p.goto(url)
  await p.waitForTimeout(2300)
  const proceed=p.getByText("继续",{exact:true})
  if(await proceed.isVisible())await proceed.click()
  await p.waitForTimeout(400)
  if(await p.getByText("开始使用",{exact:true}).isVisible())await p.keyboard.press("Escape")
  const suites={flow,p0,pictures,history,edge,matrix,feedback,extended}
  const name=process.argv[2]||"flow"
  if(!Object.hasOwn(suites,name))throw Error("请选择 "+Object.keys(suites).join("、"))
  await suites[name](p,()=>p.screenshot({path:"evidence.png"}))
}finally{await browser.close()}

import test from "node:test"
import assert from "node:assert/strict"
import {readFileSync} from "node:fs"
import {excelText,excelFormat} from "../src/excel.js"
import {pinPositions} from "../src/selection.js"
import {serialize,readQuote} from "../src/logic.js"

test("Excel 引号、颜色、货币和转义字面量不被识别为日期",()=>{
  for(const [code,out] of [
    ['#,##0.00 "USD"',"1,000.75 USD"],['0 "days"',"1001 days"],
    ['0.00 "days"',"1000.75 days"],['"USD; "0.00',"USD; 1000.75"],
    ['0.00\\d',"1000.75d"],['[$￥-804]#,##0.00',"￥1,000.75"],
    ['#,##0.00',"1,000.75"],['0.00%',"100075.00%"]
  ])assert.equal(excelText("1000.75",code),out,code)
  assert.equal(excelText("-1000.75",'#,##0.00;[Red](#,##0.00)'),"(1,000.75)")
  assert.equal(excelText("8","0000"),"0008")
  assert.equal(excelText("1.005","0.00"),"1.01")
})
test("Excel 日期、时间、累计时长和 1904 起算",()=>{
  for(const [code,expected] of [
    ["yyyy-mm-dd hh:mm","1902-09-26 18:00"],["hh:mm:ss","18:00:00"],
    ["h:mm AM/PM","6:00 PM"],["[h]:mm:ss","24018:00:00"],
    ["yyyy-mm-dd","1902-09-26"]
  ])assert.equal(excelText("1000.75",code),expected)
  assert.equal(excelText("1000.75","yyyy-mm-dd hh:mm",true),"1906-09-27 18:00")
  assert.equal(excelText("0","yyyy-mm-dd",true),"1904-01-01")
  assert.equal(excelText("60","yyyy-mm-dd"),"1900-02-29")
  assert.equal(excelText("59","yyyy-mm-dd"),"1900-02-28")
  assert.equal(excelText("61","yyyy-mm-dd"),"1900-03-01")
  assert.equal(excelText("0.5",excelFormat("20",new Map())),"12:00")
})
test("无法确定的自定义格式要求回退至原值",()=>{
  for(const code of ["[>20]0;0","0.00E+00",'0 "USD','0.0 days','_($* #,##0_)',null])
    assert.equal(excelText("1000.75",code),undefined)
  assert.equal(excelText("99999999999999999","0"),undefined)
})
test("图钉在底部向上排列，空间不足时分列",()=>{
  const slots=pinPositions([482,487,480],10,500)
  assert.deepEqual(slots.map(s=>s.top),[452,476,428])
  for(const count of [1,2,4,25]){
    const result=pinPositions(Array(count).fill(498),400,500)
    assert.equal(new Set(result.map(s=>s.column+"-"+s.top)).size,count)
    for(const pos of result)assert.ok(pos.top>=400&&pos.top<=476)
  }
})
test("网页区域回跳保留窗口坐标，兼容无坐标旧记录，拒绝越界",()=>{
  const n={kind:"area",file:"demo.html",loc:"网页区域",text:"选取区域",comment:"核对",no:1,rev:1,stamp:"1".repeat(20)}
  assert.equal(readQuote(serialize(n)).kind,"area")
  const rect=[0,.2,.89998,1]
  assert.deepEqual(readQuote(serialize({...n,rect})).rect,rect)
  for(const bad of [[0,0,1.1,1],[0,.3,1,.3],[1,0,0,1]])assert.equal(readQuote(serialize({...n,rect:bad})),undefined)
})
test("正式入口复用宿主文件树，保留来源与版本检查",()=>{
  const client=readFileSync(new URL("../client.js",import.meta.url),"utf8")
  assert.doesNotMatch(client,/workspaceFiles\.(list|search)\(/)
  assert.match(client,/workspaceFiles\.stat\(/)
  assert.match(client,/sidebar\.right\.tab\.document\.actions/)
})

// Inspect only the selected workbook or document. No macros, links or formulas are executed.
// Keep quick reads silent. Closing or replacing the view invalidates a pending result.
let stopReading
async function readOffice(s,message,read){
  guard(s)
  stopReading?.()
  const signal=s.controller.signal
  let status
  const timer=setTimeout(()=>{
    if(!active(s))return
    status=node("div","dfa-toast dfa-reading",message)
    status.role="status"
    document.body.append(status)
  },180)
  const stop=()=>{
    clearTimeout(timer)
    status?.remove()
    signal.removeEventListener("abort",stop)
    if(stopReading===stop)stopReading=null
  }
  stopReading=stop
  signal.addEventListener("abort",stop,{once:true})
  try{
    const item=await read()
    if(stopReading===stop&&active(s))return item
  }catch(err){
    if(stopReading===stop&&active(s))throw err
  }finally{stop()}
}

async function fileBytes(s){
  guard(s)
  const r=await s.ctx.remote.workspaceFiles.readBytes(s.id,{path:s.absolutePath},{},s.controller.signal)
  guard(s)
  if(!r.ok||!r.value.eof||r.value.version!==s.version||!samePath(r.value.absolutePath,s.absolutePath))
    throw Error("文件无法完整读取，或版本已更改")
  return r.value.data
}

function officeReader(bytes){
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  const u16=i=>view.getUint16(i,true), u32=i=>view.getUint32(i,true)
  const utf=new TextDecoder("utf-8",{fatal:true}), entries=new Map()
  let end=bytes.length-22
  while(end>=Math.max(0,bytes.length-65557)&&u32(end)!==0x06054b50)end--
  if(end<0||u32(end)!==0x06054b50||u16(end+10)>4096)throw Error("Office 文件结构不支持")
  let at=u32(end+16)
  for(let i=0;i<u16(end+10);i++){
    if(u32(at)!==0x02014b50)throw Error("文件目录不可读")
    const name=utf.decode(bytes.subarray(at+46,at+46+u16(at+28)))
    if(entries.has(name))throw Error("文件条目重复")
    entries.set(name,at)
    at+=46+u16(at+28)+u16(at+30)+u16(at+32)
  }
  return async (name,optional=false,wanted)=>{
    const p=entries.get(name)
    if(p==null&&optional)return null
    if(p==null)throw Error("缺少文档内容 · "+name)
    if(u16(p+8)&1)throw Error("无法批注加密文档")
    const limit=wanted?24:6
    if(u32(p+24)>limit*1024*1024)throw Error(name+" 解压后 "+(u32(p+24)/1048576).toFixed(1)+" MiB，超过 "+limit+" MiB，请拆分文件后再试")
    const header=u32(p+42), length=u32(p+20), expected=u32(p+24)
    const start=header+30+u16(header+26)+u16(header+28)
    if(u32(header)!==0x04034b50||start+length>bytes.length)throw Error("压缩数据不完整")
    const chunk=bytes.subarray(start,start+length)
    let raw=chunk
    if(u16(p+10)===8){
      const reader=new Blob([chunk]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader()
      raw=new Uint8Array(expected)
      let offset=0
      try{
        while(true){
          const {done,value}=await reader.read()
          if(done)break
          raw.set(value,offset)
          offset+=value.length
        }
      }finally{await reader.cancel()}
      if(offset!==expected)throw Error("数据不完整")
    }else if(u16(p+10)!==0||raw.length!==expected)throw Error("无法解压")
    const source=utf.decode(raw)
    if(/<!DOCTYPE|<!ENTITY/i.test(source))throw Error("不支持外部定义")
    return wanted?sharedValues(source,wanted):parseOfficeXml(source)
  }
}
function parseOfficeXml(source){
  const xml=new DOMParser().parseFromString(source,"application/xml")
  if(xml.querySelector("parsererror"))throw Error("无法解析文件")
  return xml
}
// The string table belongs to the whole workbook. Avoid creating one huge DOM.
// Parse complete groups of entries with the original namespace declarations.
async function sharedValues(source,wanted){
  const values=new Map()
  const collect=(xml,start)=>{
    let index=start
    for(const el of xml.documentElement.children){
      if(el.localName==="extLst")continue
      if(el.localName!=="si")throw Error("无法核对共享文本顺序")
      if(wanted.has(index))values.set(index,words(el))
      index++
    }
    return index
  }
  if(source.length<=1024*1024)collect(parseOfficeXml(source),0)
  else{
    const root=/^\s*(?:<\?xml[^>]*>\s*)?(<((?:[\w.-]+:)?sst)\b[^>]*>)/.exec(source)
    if(!root||source.includes("<!"))throw Error("大型共享文本格式不支持，请拆分工作簿")
    const endTag="</"+root[2]+">"
    const end=source.lastIndexOf(endTag)
    if(end<0||source.slice(end+endTag.length).trim())throw Error("共享文本不完整")
    const boundary=/<\/(?:[\w.-]+:)?si\s*>/g
    let pos=root[0].length,index=0
    while(pos<end&&values.size<wanted.size){
      boundary.lastIndex=pos+256*1024
      const next=boundary.exec(source)?boundary.lastIndex:end
      if(next-pos>2*1024*1024)throw Error("单条共享文本过大，无法核对内容")
      index=collect(parseOfficeXml(root[1]+source.slice(pos,next)+endTag),index)
      pos=next
      if(values.size<wanted.size)await new Promise(resolve=>setTimeout(resolve,0))
    }
  }
  if(values.size!==wanted.size)throw Error("工作簿缺少选区对应的共享文本，请核对原件")
  return values
}
const tags=(el,tag)=>Array.from(el?.getElementsByTagNameNS("*",tag)||[])
const words=el=>tags(el,"t").map(t=>t.textContent).join("")
export function columnName(n){
  let str=""
  for(;n>0;n=Math.floor((n-1)/26))str=String.fromCharCode((n-1)%26+65)+str
  return str
}
export function cellBounds(range){
  const pair=range.split(":").map(x=>{
    const m=/^([A-Z]{1,3})([1-9]\d{0,6})$/.exec(x)
    if(!m)throw Error("无效单元格")
    return [Array.from(m[1]).reduce((v,c)=>v*26+c.charCodeAt(0)-64,0),+m[2]]
  })
  const [[x,y],[u,v]=pair[0]]=pair
  if(pair.length>2||u>16384||v>1048576||x>u||y>v)throw Error("请重选连续范围")
  return {x,y,u,v}
}
function valueOfCell(cell,shared,formats,date1904,unparsed){
  const raw=tags(cell,"v")[0]?.textContent, type=cell.getAttribute("t")
  if(type==="inlineStr")return words(cell)
  if(raw==null||raw==="")return tags(cell,"f").length?"[未保存计算结果]":""
  if(type==="s")return shared.get(+raw)
  if(type==="b")return raw==="1"?"TRUE":"FALSE"
  if(type&&type!=="n")return raw
  const style=cell.getAttribute("s")
  const code=formats[+style]??(style==null&&!formats.length?"General":null)
  const value=excelText(raw,code,date1904)
  if(value!==undefined)return value
  unparsed.add(cell.getAttribute("r"))
  return raw
}
export function cellWarning(n,withHeaders=n.includeHeaders){
  const cells=[...(n.formatCells||[])]
  if(withHeaders&&n.headerFormatCells)cells.push(...n.headerFormatCells)
  if(!cells.length)return ""
  return cells.slice(0,8).join("、")+(cells.length>8?" 等":"")+" 的格式未还原，读取时已保留原始值，请核对。"
}
async function spreadsheet(s,n){
  const xml=officeReader(await fileBytes(s))
  const wb=await xml("xl/workbook.xml"), rels=await xml("xl/_rels/workbook.xml.rels")
  const def=tags(wb,"sheet").find(el=>el.getAttribute("name")===n.sheet)
  if(!def||!["visible",null].includes(def.getAttribute("state")))throw Error("请切换到可见工作表")
  const rid=def.getAttribute("r:id")
  const link=tags(rels,"Relationship").find(r=>r.getAttribute("Id")===rid)?.getAttribute("Target")
  if(!link||! /^(\/?xl\/)?worksheets\/[^/]+\.xml$/.test(link))throw Error("无法识别工作表")
  const sheet=await xml("xl/"+link.replace(/^\/?xl\//,""))
  const date1904=["1","true"].includes(tags(wb,"workbookPr")[0]?.getAttribute("date1904"))
  const unparsed=new Set()
  const styles=await xml("xl/styles.xml",true)
  const fmt=new Map(tags(styles,"numFmt").map(el=>[el.getAttribute("numFmtId"),el.getAttribute("formatCode")]))
  const formats=tags(tags(styles,"cellXfs")[0],"xf").map(f=>excelFormat(f.getAttribute("numFmtId")||"0",fmt))
  let range=cellBounds(n.address)
  const merged=tags(sheet,"mergeCell").map(m=>m.getAttribute("ref"))
  for(const ref of merged){
    const {x,y,u,v}=cellBounds(ref)
    if(range.x<=u&&range.u>=x&&range.y<=v&&range.v>=y){
      range={x:Math.min(range.x,x),y:Math.min(range.y,y),u:Math.max(range.u,u),v:Math.max(range.v,v)}
    }
  }
  const {x,y,u,v}=range
  if((u-x+1)*(v-y+1)>200)throw Error("本次选中 "+((u-x+1)*(v-y+1))+" 格，最多 200 格，请分批选择")
  const start=columnName(x)+y,end=columnName(u)+v
  n.address=start===end?start:start+":"+end
  n.loc=n.sheet+" · "+n.address
  const hidden=el=>["true","1"].includes(el.getAttribute("hidden"))
  const hiddenRows=new Set(tags(sheet,"row").filter(hidden).map(el=>+el.getAttribute("r")))
  const hiddenCols=tags(sheet,"col").filter(hidden).map(c=>[+c.getAttribute("min"),+c.getAttribute("max")])
  const cells=new Map(tags(sheet,"c").map(c=>[c.getAttribute("r"),c]))
  const wanted=new Set()
  for(let row=y;row<=v;row++)for(let col=x;col<=u;col++){
    for(const [c,r] of [[col,row],[col,1],[1,row]]){
      if(hiddenRows.has(r)||hiddenCols.some(([a,b])=>c>=a&&c<=b))continue
      const cell=cells.get(columnName(c)+r)
      if(cell?.getAttribute("t")!=="s"||((c!==col||r!==row)&&tags(cell,"f").length))continue
      const index=tags(cell,"v")[0]?.textContent
      if(!/^\d{1,9}$/.test(index))throw Error("共享文本编号无效")
      wanted.add(+index)
    }
  }
  const shared=wanted.size?await xml("xl/sharedStrings.xml",false,wanted):new Map()
  guard(s)
  const skip=[],formulas=[],lines=[],grid=[]
  for(let row=y;row<=v;row++){
    const values=[]
    for(let col=x;col<=u;col++){
      const key=columnName(col)+row,cell=cells.get(key)
      if(hiddenRows.has(row)||hiddenCols.some(([a,b])=>col>=a&&col<=b)){skip.push(key);values.push("[隐藏]");continue}
      const f=tags(cell,"f")[0]?.textContent
      if(f)formulas.push(key+"　"+(/[\[\]\\:"']|https?|hyperlink|external/i.test(f.replace(/\$?[A-Z]{1,3}\$?\d+:\$?[A-Z]{1,3}\$?\d+/gi,""))?"[已隐藏可能含外部信息的公式]":"="+f))
      values.push(cell?valueOfCell(cell,shared,formats,date1904,unparsed):"")
    }
    grid.push(values)
    lines.push(values.join("\t"))
  }
  if(skip.length)n.loc+=" · 已跳过 "+skip.join("、")
  const headers=[],headerIssues=new Set()
  function candidate(col,row){
    if(hiddenRows.has(row)||hiddenCols.some(([a,b])=>col>=a&&col<=b))return
    const key=columnName(col)+row,cell=cells.get(key)
    if(!cell||tags(cell,"f").length)return
    const value=valueOfCell(cell,shared,formats,date1904,headerIssues)
    if(value&&value.length<=120)headers.push(key+" "+value)
    else headerIssues.delete(key)
  }
  if(y>1)for(let col=x;col<=u;col++)candidate(col,1)
  if(x>1)for(let row=y;row<=v;row++)candidate(1,row)
  n.formatCells=[...unparsed]
  n.headerFormatCells=[...headerIssues]
  n.grid=grid
  n.headers=headers.join(" · ")
  n.text=lines.join("\n")
  n.formulas=formulas.join("\n")
  if(!n.text.trim())n.text="[空值]"
  if(n.text.length+n.formulas.length>6000)throw Error("选区内容过长，请分批选择")
  return n
}
async function cellNote(s){
  const n=readCells(s.body),bounds=cellBounds(n.address)
  const count=(bounds.u-bounds.x+1)*(bounds.v-bounds.y+1)
  if(count>200)throw Error("本次选中 "+count+" 格，最多 200 格，请分批选择")
  const item=await readOffice(s,"正在读取选中的单元格…",()=>spreadsheet(s,n))
  if(!item)return
  delete item.grid
  edit(s,fresh(s,item))
}

async function originalWord(s){
  const doc=await readOffice(s,"正在读取 Word 原文…",async()=>officeReader(await fileBytes(s))("word/document.xml"))
  if(!doc)return
  const paragraphs=tags(doc,"p").map(p=>tags(p,"t")
    .filter(t=>{
      for(let e=t.parentElement;e;e=e.parentElement)if(["del","moveFrom"].includes(e.localName))return false
      return !tags(t.parentElement,"vanish").length
    })
    .map(t=>t.textContent).join(""))
  const el=panel(s,"按 Word 原文批注")
  el.append(node("p","dfa-muted","按文档中的段落顺序读取。点击一段或拖选段内文字后核对。"))
  const list=node("div","dfa-list")
  el.append(list)
  paragraphs.forEach((text,i)=>{
    if(!text.trim())return
    const b=button(text,()=>{
      const selection=getSelection()
      const part=selection.rangeCount&&!selection.isCollapsed&&b.contains(selection.anchorNode)&&b.contains(selection.focusNode)?textPart(b,selection.getRangeAt(0)):null
      const exact=part?.exact||text
      if(exact.length>6000)throw Error("请缩小选区")
      edit(s,fresh(s,{kind:"word",text:exact,paragraph:i,loc:"Word 原文第 "+(i+1)+" 段 · 第 "+(Array.from(text.slice(0,part?.start||0)).length+1)+"–"+Array.from(text.slice(0,(part?.start||0)+exact.length)).length+" 字"}))
    },"dfa-file dfa-word")
    b.dataset.paragraph=i
    list.append(b)
  })
  return list
}

async function cellReview(s,n){
  const live=await readOffice(s,"正在从原表核对单元格…",()=>spreadsheet(s,{address:n.address,sheet:n.sheet,kind:"cells"}))
  if(!live)return
  const el=panel(s,"定位到 "+n.sheet+" · "+n.address)
  el.append(node("div","dfa-muted","以下是从原文件重新读取的选区。工作表中的滚动位置保持不变。"))
  const warning=cellWarning(live,false)
  if(warning)el.append(node("p","dfa-warn",warning))
  const {x,y,u,v}=cellBounds(live.address)
  const box=node("div","dfa-list")
  const table=node("table","dfa-grid"),head=node("tr")
  head.append(node("th","",""))
  for(let col=x;col<=u;col++)head.append(node("th","",columnName(col)))
  table.append(head)
  for(let r=y;r<=v;r++){
    const tr=node("tr")
    tr.append(node("th","",String(r)))
    for(const value of live.grid[r-y])tr.append(node("td","",value))
    table.append(tr)
  }
  box.append(table)
  el.append(box,node("p","dfa-muted",live.loc))
  if(live.text!==n.text)el.append(node("div","dfa-warn","保存的摘录与原表数值不同"),node("pre","dfa-quote",n.text))
  el.append(node("p","dfa-comment",n.comment),button("查看批注",()=>edit(s,n)))
}

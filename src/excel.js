// Format only known patterns. An unrecognised code must never turn money into a date.
const builtinFormats={
  0:"General",1:"0",2:"0.00",3:"#,##0",4:"#,##0.00",9:"0%",10:"0.00%",
  14:"yyyy-mm-dd",15:"dd-mmm-yy",16:"dd-mmm",17:"mmm-yy",
  18:"h:mm AM/PM",19:"h:mm:ss AM/PM",20:"h:mm",21:"h:mm:ss",
  22:"yyyy-mm-dd h:mm",45:"mm:ss",46:"[h]:mm:ss",49:"@"
}
export function excelFormat(id,custom){
  return custom.get(id)??builtinFormats[id]??null
}

function splitFormats(code){
  const sections=[""]
  let quoted=false
  for(let i=0;i<code.length;i++){
    const c=code[i]
    if(c==='"')quoted=!quoted
    if(!quoted&&c===";"){sections.push("");continue}
    sections[sections.length-1]+=c
    if(!quoted&&c==="\\"&&i+1<code.length)sections[sections.length-1]+=code[++i]
  }
  return quoted||sections.length>4?[]:sections
}

function dateText(num,pattern,date1904){
  if(num<0||num>=2958466)return
  const duration=/^\[h\]:mm(:ss)?$/i.test(pattern)
  const clock=duration||/^(?:hh?:mm(?::ss)?(?: AM\/PM)?|mm:ss)$/i.test(pattern)
  const calendar=/^(?:yyyy[-/.]mm?[-/.]dd?|mm?[-/.]dd?[-/.](?:yyyy|yy)|dd?[-/.]mm?[-/.](?:yyyy|yy)|dd-mmm(?:-yy)?|mmm-yy|yyyy"年"mm?"月"dd?"日")(?: hh?:mm(?::ss)?(?: AM\/PM)?)?$/i.test(pattern)
  if(!clock&&!calendar)return
  const time=/[:]/.test(pattern)
  const seconds=time?Math.round(num*86400):0
  const day=time?Math.floor(seconds/86400):Math.floor(num)
  // Excel preserves the fictitious 1900-02-29 at serial 60.
  if(!date1904&&calendar&&day===0)return
  const leap=!date1904&&day===60
  const date=new Date((day-(date1904?24107:day<60?25568:25569))*86400000)
  const year=date.getUTCFullYear(), month=date.getUTCMonth()+1, d=leap?29:date.getUTCDate()
  if(calendar&&year>9999)return
  const hour=Math.floor(seconds/3600)%24,min=Math.floor(seconds/60)%60
  const h=/AM\/PM/i.test(pattern)?hour%12||12:hour
  const pad=n=>String(n).padStart(2,"0")
  const names="Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")
  return pattern.replace(/"([^"]*)"|AM\/PM|\[h\]|yyyy|yy|mmm|mm?|dd?|hh?|ss/gi,(token,literal,i)=>{
    if(literal!==undefined)return literal
    const minute=clock||pattern.slice(0,i).endsWith(":")
    switch(token.toLowerCase()){
      case "yyyy":return year
      case "yy":return pad(year%100)
      case "mmm":return names[month-1]
      case "m":return minute?min:month
      case "mm":return pad(minute?min:month)
      case "dd":return pad(d)
      case "d":return d
      case "[h]":return Math.floor(seconds/3600)
      case "h":return h
      case "hh":return pad(h)
      case "ss":return pad(seconds%60)
      case "am/pm":return hour<12?"AM":"PM"
    }
  })
}

// Return undefined when the caller should show the original value and a warning.
export function excelText(raw,code,date1904=false){
  if(code==="General"||code==="@")return raw
  if(!code||code.length>512||!raw.trim()||!Number.isFinite(+raw))return
  const num=Number(raw),sections=splitFormats(code)
  if(!sections.length||/\[[<>=]/.test(code))return
  let pattern=sections[num===0&&sections.length>2?2:num<0&&sections.length>1?1:0]
  pattern=pattern.replace(/^\[(?:black|blue|cyan|green|magenta|red|white|yellow|color\d+)\]/i,"")
  const date=dateText(num,pattern,date1904)
  if(date!==undefined)return date
  // Strip quoted/escaped literals before inspecting the numeric placeholders.
  const literals=[]
  if(pattern.includes("\u0000"))return
  const masked=pattern.replace(/"([^"]*)"|\\(.)|\[\$([^\]\-]+)(?:-[\da-f]+)?\]/gi,(_,q,e,c)=>{
    literals.push(q??e??c);return "\u0000"
  })
  const match=/^([\u0000 $€¥￥£()+-]*)(#,##0|0{1,20})(?:\.(0{1,12}))?(%?)([\u0000 $€¥￥£()+-]*)$/.exec(masked)
  if(!match)return
  const [,prefix,whole,decimal="",percent,suffix]=match
  const amount=Math.abs(num)*(percent?100:1)
  if(!Number.isFinite(amount)||amount>=1e21||raw.split(/[eE]/)[0].replace(/\D/g,"").replace(/^0+/,"").length>15)return
  const value=amount.toLocaleString("en-US",{useGrouping:whole.includes(","),
    minimumIntegerDigits:whole.includes(",")?1:whole.length,
    minimumFractionDigits:decimal.length,maximumFractionDigits:decimal.length})
  return ((num<0&&sections.length===1?"-":"")+prefix+value+percent+suffix).replace(/\u0000/g,()=>literals.shift())
}

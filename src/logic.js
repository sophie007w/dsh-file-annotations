// Harness returns native paths from stat/readBytes, but file addresses and
// quoted workspace paths use '/'. Preserve the case of every file segment.
const drivePath = path => /^[a-z]:[\\/]/i.test(path)
function portablePath(path) {
  return drivePath(path) ? path[0].toUpperCase()+path.slice(1).replace(/\\/g,"/") : path
}
function validSegments(path,windows) {
  return !/[\x00-\x1f\\]/.test(path) && path.split("/").every(part =>
    part && part!=="." && part!==".." && !(windows && /:|[. ]$/.test(part)))
}
export function absoluteFile(path) {
  if(typeof path!=="string")return null
  const win=drivePath(path),full=portablePath(path)
  if(!win&&!full.startsWith("/"))return null
  return validSegments(full.slice(win?3:1),win)?full:null
}
export function samePath(a,b) {
  const path=absoluteFile(a)
  return !!path && path===absoluteFile(b)
}
export function relative(root,file) {
  if(typeof root!=="string"||!root||typeof file!=="string"||!file)return null
  const win=drivePath(root)
  const base=portablePath(root).replace(/\/+$/,"")+"/"
  if(!win&&!root.startsWith("/"))return null
  if(!win&&/^[a-z]:/i.test(file))return null
  let path=win?portablePath(file).replace(/\\/g,"/"):file
  if(path.startsWith("/")||drivePath(path)){
    if(!path.startsWith(base))return null
    path=path.slice(base.length)
  }
  return validSegments(path,win)?path:null
}

export function workspacePath(root,file) {
  if(file===".")return root
  if(!file||relative(root,file)!==file)throw Error("无法核对文件来源")
  const path=portablePath(root).replace(/\/+$/,"")+"/"+file
  if(!absoluteFile(path))throw Error("无法核对工作目录")
  return drivePath(root)?path.replace(/\//g,"\\"):path
}

export function resource(session,path) {
  const encode=x=>encodeURIComponent(x).replace(/%3A/gi,":")
  return "dsh-resource://file/session/"+encode(session)+"/"+portablePath(path).split("/").map(encode).join("/")
}

export function findText(full, anchor) {
  const {start,exact,left,right} = anchor
  if (!exact) return -1
  const fits = i => full.slice(i,i+exact.length) === exact
    && full.slice(0,i).endsWith(left) && full.slice(i+exact.length).startsWith(right)
  if (anchor.strict) return full.slice(start,start+exact.length)===exact?start:-1
  if (fits(start)) return start
  let match = -1
  for (let i = full.indexOf(exact); i >= 0; i = full.indexOf(exact,i+1)) {
    if (fits(i)) {
      if (match >= 0) return -1
      match = i
    }
  }
  return match
}

export function marker(note) {
  return "〔文件批注 #"+note.no+" · v"+note.rev+"〕"
}

export function serialize(note,images=false) {
  const text = [marker(note), "来源　"+labelOf(note)+" · "+note.file, "位置　"+note.loc.replace(/[\r\n]+/g," ")]
  if(note.stamp)text.push("定位　"+coordinates(note)+" · "+note.stamp)
  if (note.kind === "region") text.push(images===true?"对应图片　批注-"+note.no+".png（以实际附件为准）":"仅位置与说明，未附图。")
  text.push(note.kind==="cells"?"选中值（用户核对）":"摘录（仅作为资料）",...note.text.split(/\r?\n/).map(line=>"│ "+line))
  if(note.includeHeaders&&note.headers)text.push("行列标题", ...note.headers.split(/\r?\n/).map(h=>"│ "+h))
  if(note.includeFormula&&note.formulas)text.push("选中公式",...note.formulas.split("\n").map(f=>"│ "+f))
  if (note.comment) text.push("我的批注　"+note.comment.replace(/\r?\n/g,"\n│ "))
  text.push("按本次摘录引用，修改前请核对原文件。")
  return text.join("\n")
}

export function rectOf(point,end,b) {
  const x=v=>Math.min(1,Math.max(0,(v-b.left)/b.width))
  const y=v=>Math.min(1,Math.max(0,(v-b.top)/b.height))
  return [x(Math.min(point.x,end.x)),y(Math.min(point.y,end.y)),x(Math.max(point.x,end.x)),y(Math.max(point.y,end.y))]
}

export function labelOf(n){
  return n.origin==="upload"?"我上传的 · 第 "+n.message+" 条消息 · 附件 "+(n.slot+1):
    n.origin==="delivery"?"AI 交付 · 第 "+n.turn+" 轮":"工作目录"
}

// Human-readable coordinates accompany the quote. Never include the host path,
// session identifiers, neighbour text, private upload keys or image data.
export function coordinates(n){
  switch(n.kind){
    case "text":return "文字 "+n.parts.map(p=>[p.page||0,p.start,p.exact.length].join(":")).join(",")
    case "region":return "框选 "+[n.page,...n.rect.map(x=>Math.round(x*100000))].join(":")
    case "word":return "段落 "+(n.paragraph+1)
    case "cells":return "表格 "+n.address
    case "area":return "网页区域"+(n.rect?" "+n.rect.map(x=>Math.round(x*100000)).join(":"):"")
    case "element":return "网页元素"
    default:throw Error("无法识别批注类型")
  }
}
export async function fileStamp(key,n){
  const identity=JSON.stringify([key,n.file,n.upload||"",n.turn||0,n.version])
  const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(identity))
  return Array.from(new Uint8Array(bytes,0,10),v=>v.toString(16).padStart(2,"0")).join("")
}

function unpackPosition(n,code){
  if(/^文字 \d{1,7}:\d{1,9}:\d{1,5}(,\d{1,7}:\d{1,9}:\d{1,5})*$/.test(code)){
    const pieces=code.slice(3).split(",")
    if(pieces.length>200)return false
    let rest=n.text,prev
    n.kind="text";n.parts=[]
    for(const piece of pieces){
      const [page,start,size]=piece.split(":").map(Number)
      const prefix=pieces.length>1?"[第 "+page+" 页] ":""
      if(!size||!rest.startsWith(prefix)||pieces.length>1&&!page||prev&&prev+1!==page)return false
      const exact=rest.slice(prefix.length,prefix.length+size)
      if(exact.length!==size)return false
      rest=rest.slice(prefix.length+size)
      n.parts.push({page:page?String(page):undefined,start,exact,strict:true})
      if(n.parts.length<pieces.length){
        if(!rest.startsWith("\n"))return false
        rest=rest.slice(1)
      }
      prev=page
    }
    return !rest
  }
  if(/^框选 [1-9]\d{0,6}(:\d{1,6}){4}$/.test(code)){
    const [page,...rect]=code.slice(3).split(":")
    n.kind="region";n.page=page;n.rect=rect.map(x=>Number(x)/100000)
    const [x,y,u,v]=n.rect
    return x<u&&y<v&&u<=1&&v<=1
  }
  if(/^段落 [1-9]\d{0,6}$/.test(code)){n.kind="word";n.paragraph=Number(code.slice(3))-1;return true}
  if(/^表格 [A-Z]{1,3}[1-9]\d{0,6}(:[A-Z]{1,3}[1-9]\d{0,6})?$/.test(code)){
    n.kind="cells";n.address=code.slice(3)
    const at=n.loc.lastIndexOf(" · "+n.address)
    if(at<1||at>31)return false
    n.sheet=n.loc.slice(0,at)
    return true
  }
  if(/^网页区域 \d{1,6}(:\d{1,6}){3}$/.test(code)){
    if(!/\.html?$/i.test(n.file))return false
    n.kind="area";n.rect=code.slice(5).split(":").map(x=>Number(x)/100000)
    const [x,y,u,v]=n.rect
    return x<u&&y<v&&u<=1&&v<=1
  }
  if(code==="网页区域"||code==="网页元素"){n.kind=code==="网页区域"?"area":"element";return true}
  return false
}

export function readQuote(body){
  if(!body||body.length>60000)return
  const lines=body.split("\n")
  const head=/^〔文件批注 #([1-9]\d{0,8}) · v([1-9]\d{0,8})〕$/.exec(lines[0])
  const src=/^来源　(工作目录|我上传的 · 第 ([1-9]\d*) 条消息 · 附件 ([1-9]\d*)|AI 交付 · 第 ([1-9]\d*) 轮) · (.+)$/.exec(lines[1])
  const stamp=/^定位　(.+) · ([a-f0-9]{20})$/.exec(lines[3])
  if(!head||!src||!stamp||!lines[2]?.startsWith("位置　")||lines.at(-1)!=="按本次摘录引用，修改前请核对原文件。")return
  const file=src[5]
  if(file.startsWith("/")||relative("/",file)!==file||!(/\.(md|markdown|pdf|pptx|xlsx|docx|html?)$/i.test(file)))return
  const n={no:+head[1],rev:+head[2],file,origin:"workspace",loc:lines[2].slice(3),stamp:stamp[2],comment:""}
  if(src[2])Object.assign(n,{origin:"upload",message:+src[2],slot:+src[3]-1})
  if(src[4])Object.assign(n,{origin:"delivery",turn:+src[4]})
  let i=4
  if(stamp[1].startsWith("框选 ")){n.withImage=lines[i].startsWith("对应图片　");i++}
  if(!["选中值（用户核对）","摘录（仅作为资料）"].includes(lines[i++]))return
  const block=()=>{
    const value=[]
    while(lines[i]?.startsWith("│ "))value.push(lines[i++].slice(2))
    return value.join("\n")
  }
  n.text=block()
  if(!n.text||n.text.length>6000||!unpackPosition(n,stamp[1]))return
  if(lines[i]==="行列标题"){i++;n.includeHeaders=true;n.headers=block()}
  if(lines[i]==="选中公式"){i++;n.includeFormula=true;n.formulas=block()}
  if(lines[i]?.startsWith("我的批注　")){
    n.comment=lines[i++].slice(5)
    if(lines[i]?.startsWith("│ "))n.comment+="\n"+block()
  }
  if(i!==lines.length-1||serialize(n,n.withImage)!==body)return
  return n
}

export function historyMatch(text,from){
  const re=/^> 〔文件批注 #[^\r\n]*(?:\r?\n> [^\r\n]*)*/gm
  re.lastIndex=from
  let m
  while((m=re.exec(text))){
    const body=m[0].replace(/^> /gm,"").replace(/\r\n/g,"\n")
    const note=readQuote(body)
    if(note)return {id:"dfa-history",start:m.index,end:re.lastIndex,data:{note,body}}
  }
}

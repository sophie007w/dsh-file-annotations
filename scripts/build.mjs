import {readFileSync,writeFileSync} from "node:fs"
const read = path => readFileSync(new URL("../"+path,import.meta.url),"utf8")
const script = ["logic","bridge","sources","history","selection","excel","office","media","html","panel","dock","integration"].map(name =>
  read("src/"+name+".js").replace(/^export /gm,"")
).join("\n")
const code = `window.__ModuleLoader__.load({id:"dsh-deepnote",factory:require=>{
"use strict"
const React = require("react")
const styles = ${JSON.stringify(read("src/panel.css"))}
${script}
return {apply,inject:["slots","sidebarRight","remote","remote:workspaceFiles","sessions","conversation","uiConversation"]}
}})\n`
writeFileSync(new URL("../client.js",import.meta.url),code)

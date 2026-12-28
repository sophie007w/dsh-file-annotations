export function bridge(){
  const pkg="dsh-file-annotations", name="annotationFiles"
  const string=(symbol,max)=>({mode:"strict",typeSymbol:symbol,jsonSchema:{type:"string",maxLength:max},
    create:()=>({parse:v=>{if(typeof v!=="string"||v.length>max||v.includes("\0"))throw Error("invalid");return v}})})
  const parameters=[
    {name:"workspaceFileScope",wire:"workspaceFileScopeId",source:"lookup",lookup:"workspaceFileScope",codec:string("@deepseek-ai/dsh-session/types#SessionId",256)},
    {name:"key",wire:"key",source:"json",codec:string(pkg+"#key",256)}
  ]
  const method="resolve"
  return {package:pkg,descriptors:[{id:pkg+"#"+name+"/"+method,namespace:name,method,service:name,
    invocation:{kind:"direct"},parameters,cancellation:{parameter:"signal"},result:string(pkg+"#result",2000000)}]}
}

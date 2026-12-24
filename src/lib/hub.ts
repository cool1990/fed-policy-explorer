const base = "https://raw.githubusercontent.com/cool1990/Macro-Data-Hub/main/api/v1/fed/"
type Manifest = {version:number;startup:string;files:Record<string,string>}
let active:Manifest
const loaded = new Map<string,unknown>()
const required = [
  "market","press","conference","officials","notes","vintages","summaries","statementTranslations",
  "history/indicators","history/meta","history/target","history/dff","history/premeeting-macro",
  ...["pce_core_yoy","cpi_core_yoy","unrate","payems_diff","sp500"].map(k=>"history/indicators/"+k)
].map(k=>k+".json")

async function fetchOK(url:string) {
  const paths = typeof location==="undefined" || location.hostname==="localhost"
    ? [url] : [url.replace(base,"/macro-api/"),url]
  for(const path of paths){
    try {
      const response=await fetch(path,{cache:"no-cache",signal:AbortSignal.timeout(20000)})
      if(response.ok&&!response.headers.get("content-type")?.includes("text/html"))return response
    } catch { /* try the alternate transport */ }
  }
  throw Error("无法连接数据仓库")
}
async function checked(response:Response,hash:string){
  const bytes=await response.arrayBuffer()
  const actual=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),x=>x.toString(16).padStart(2,"0")).join("")
  if(actual!==hash) throw Error("数据版本不一致")
  if(new Uint8Array(bytes)[0]===31){
    return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).json()
  }
  return JSON.parse(new TextDecoder().decode(bytes))
}
async function read(manifest:Manifest,key:string,cache?:Cache){
  const hash=key==="startup.gz"?manifest.startup:manifest.files[key]
  if(!/^[0-9a-f]{64}$/.test(hash))throw Error("无对应档案")
  const url=base+key+"?v="+hash
  const saved=await cache?.match(url).catch(()=>undefined)
  if(saved){
    try{return await checked(saved,hash)} catch{await cache?.delete(url)}
  }
  const response=await fetchOK(url)
  const copy=response.clone()
  const result=await checked(response,hash)
  await cache?.put(url,copy).catch(()=>{})
  return result
}
function storage(){return globalThis.caches?.open("macro-v1").catch(()=>undefined)}
export async function start(){
  const cache=await storage()
  const url=base+"package.json"
  async function use(m:Manifest){
    if(m.version!==1)throw Error("版本不兼容")
    const data=await read(m,"startup.gz",cache)
    if(required.some(k=>!data[k]))throw Error("启动包缺少必要数据")
    for(const [key,value] of Object.entries(data))loaded.set(key,value)
    active=m
  }
  try{
    const manifest=await (await fetchOK(url+"?check="+Date.now())).json()
    await use(manifest)
    await cache?.put(url,new Response(JSON.stringify(manifest))).catch(()=>{})
    if(cache)void cache.keys().then(keys=>Promise.all(keys.filter(k=>k.url!==url&&!JSON.stringify(manifest).includes(new URL(k.url).searchParams.get("v")||"missing")).map(k=>cache.delete(k)))).catch(()=>{})
  }catch(error){
    const prior=await cache?.match(url)
    if(!prior)throw error
    await use(await prior.json())
    document.getElementById("notice")!.textContent="未能同步最新数据，正在使用上次校验的版本。未缓存的资料可能无法打开。"
  }
}
export function snapshot(key:string){
  if(!loaded.has(key))throw Error("缺少数据 "+key)
  return loaded.get(key)
}
export async function historyFile(url:string){
  const key="history/"+url.split("data/").pop()!.split("?")[0]
  if(loaded.has(key))return loaded.get(key)
  return read(active,key,await storage())
}

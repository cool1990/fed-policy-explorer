import notes from "./notes.json"
import {useState,useEffect} from "react"
import seed from "./market.json"
import equity from "../public/data/indicators/sp500.json"
const url="https://cool1990.github.io/Invest_Dashboard_V2/"
const groups=[
 ["金融条件","effr:3:2 年美债","yields:0:10 年美债","yields:1:10 年实际利率","curve:0:10 年 − 2 年:百分点","nfci:0:NFCI: ","hy:0:高收益债利差","hy:1:投资级利差","sofr_iorb:0:SOFR − IORB:bp","reserves_lv:0:银行准备金:十亿美元","usd:0:美元指数: ","sp500:0:标普 500:点"],
 ["经济环境","gdp_q:0:实际 GDP 季环比年化","real_pce:0:实际消费同比","nfp:0:新增非农:千人","nfp:1:非农三月均值:千人","unrate:0:失业率","claims:0:初请四周均值:千人","ahe:0:平均时薪同比","core_pce:1:核心 PCE 同比","core_cpi:1:核心 CPI 同比","expect:0:5y5y 通胀预期"]
]
type Point=[string,number]
function plot(data:Point[],color:string){
 const v=data.map(p=>p[1]),lo=Math.min(...v),hi=Math.max(...v)
 return <svg viewBox="0 0 110 34" width="100%" height="34" aria-hidden><polyline fill="none" stroke={color} strokeWidth="2" points={v.map((n,i)=>1+i*108/(v.length-1||1)+','+(31-28*(n-lo)/(hi-lo||1))).join(' ')}/></svg>
}
function change(n:number){return (n>0?'+':'')+Number(n.toFixed(3))}
export default function Monitor(){
 const feed=seed
 const [market,setMarket]=useState(seed),[status,setStatus]=useState("正在核对宏观看板")
 useEffect(()=>{
 const refresh=async()=>{
 try{
 const d=await (await fetch(url+"data/macro/dashboard.json",{cache:"no-store",signal:AbortSignal.timeout(12000)})).json()
 if(!(d.asof>=seed.asof))throw Error()
 const charts={...seed.charts}
 for(const k of Object.keys(charts) as (keyof typeof charts)[]){
 const rows=charts[k].map((_,i)=>d.charts[k].series[i].data.filter((p:Point)=>Number.isFinite(p[1])).slice(-62))
 if(rows.some((r,i)=>r.length<2 || d.charts[k].series[i].name!==seed.labels[k][i] || r.at(-1)[0]<charts[k][i].at(-1)![0] || r.some((p:Point,j:number)=>j>0 && p[0]<=r[j-1][0])))throw Error()
 charts[k]=rows as typeof charts[typeof k]
 }
 setMarket({...seed,asof:d.asof,charts});setStatus("宏观看板已同步")
 }catch{setStatus("未连上看板 · 使用内置快照")}
 }
 refresh();const timer=setInterval(refresh,900000);return ()=>clearInterval(timer)
 },[])
 const data:Record<string,unknown>={...market.charts,sp500:[equity.points.slice(-62)]}
 const points=(k:string,i=0)=>(data[k] as Point[][])[i].filter(p=>Number.isFinite(p[1]))
 const last=(k:string,i=0)=>points(k,i).at(-1)!
 const defaults=["实际 EFFR","下次会议后","今年底","明年底"]
 const all=[...defaults,...groups.flatMap(g=>g.slice(1).map(x=>x.split(":")[2]))]
 const [chosen,choose]=useState<string[]>(()=>{try{const a=JSON.parse(localStorage.getItem("focus3")||"null");if(Array.isArray(a))return a.filter(n=>all.includes(n))}catch{}return defaults})
 function save(next:string[]){choose(next);try{localStorage.setItem("focus3",JSON.stringify(next))}catch{}}
 const nf=last("nfci")[1],jobs=last("nfp")[1],avg=last("nfp",1)[1]
 return <div className="monitor">
 <div className="sync"><span>{status} · {market.asof}</span><a href={url+"macro.html"} target="_blank" rel="noreferrer">宏观看板 ↗</a></div>
 <div className="duo">
 <section className="pathbox"><h2>政策效果 · 关注指标<button onClick={()=>save(defaults)}>恢复默认</button></h2>
 <select aria-label="添加关注指标" value="" onChange={e=>save([...chosen,e.target.value])}><option value="" disabled>＋ 添加指标</option>{all.filter(n=>!chosen.includes(n)).map(n=><option key={n}>{n}</option>)}</select>
 <div className="pathcards">{chosen.map(name=>{
 const i=defaults.indexOf(name),future=i>0
 const [k,j,,unit="%"]=(groups.flat().find(x=>x.split(":")[2]===name)||"effr:2").split(":")
 const seq=future?feed.hist.map(r=>[r[0],r[i]] as Point):points(k,+j).slice(-38)
 const [date,v]=seq.at(-1)!,diff=seq.length>1?v-seq.at(-2)![1]:null
 return <div key={name}><button className="removeFocus" aria-label={"移除"+name} onClick={()=>save(chosen.filter(n=>n!==name))}>×</button><span>{name}</span><b>{v.toLocaleString("en-US",{minimumFractionDigits:future?3:unit==="%"?2:0,maximumFractionDigits:3})}{unit==="%"?"%":""}</b>{plot(seq,i===0?"#fff":"#92ecd1")}<small>{diff===null?"首笔":unit==="%"?change(diff*100)+" bp":change(diff)+" "+unit}<br/>{date}</small></div>
 })}</div>
 </section>
 <section><h2>官员发言 <a href="https://www.federalreserve.gov/newsevents/speeches.htm" target="_blank" rel="noreferrer">理事会官网 ↗</a></h2>
 <div className="talks">{feed.sp.map(([date,title,link])=>{
 const [time,name,subject,reason,stance]=(notes as Record<string,string[]>)[link]||[date,title.split(",")[0],title,"新稿尚待核读，请查阅官方全文。","待研判"]
 return <a key={link} href={link} target="_blank" rel="noreferrer"><div><time>{time} 美东</time>　<strong>{name}</strong> <em className={stance==="偏鹰"?"hawk":""}>{stance}</em><div title={title}>{subject} ↗</div><p>{reason}</p></div></a>})}</div><small>美联储官网 · 收录至 {feed.sp[0][0]} · 时间按官网发布，立场为本次发言解读</small></section>
 </div>
 <div className="duo">{groups.map(([title,...items],j)=><section key={title}><h2>{title}<small>近 24 期 · 较上期</small></h2>
 <p className="insight">{j?<>新增非农 {jobs} 千人，{jobs<avg?"低于":jobs>avg?"高于":"等于"}近三个月均值 {avg} 千人。核心 PCE 同比 {last("core_pce",1)[1].toFixed(2)}%。</>:<>NFCI {nf.toFixed(3)}，金融条件{nf<0?"较历史平均宽松":nf>0?"较历史平均偏紧":"接近历史平均"}。高收益债利差 {(last("hy")[1]*100).toFixed(0)} bp。</>}</p>
 {items.map(item=>{
 const [k,i,label,u="%"]=item.split(":"),s=points(k,+i).slice(-24),[date,v]=s.at(-1)!,delta=v-s.at(-2)![1]
 return <div className="reading" key={item}><div>{label}<small>{date} · {u.trim()||"指数"}</small></div>{plot(s,j?"#5672ae":"#008172")}<strong>{v.toLocaleString("en-US",{maximumFractionDigits:3})}{u==="%"?u:""}</strong><span>{u==="%"?change(delta*100)+" bp":change(delta)}</span></div>
 })}</section>)}</div>
 <p>日期为观测期，各指标发布频率不同。宏观看板每 15 分钟检查更新，标普和官员讲话按站点快照展示，EFFR 预期按最近导入的报价日展示。同期变化仅供对照，无法单独证明政策因果关系。</p></div>
}
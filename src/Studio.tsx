import {latestBrief} from "./lib/latestMeeting"
import type {Bundle} from "./types"
import pce from "../public/data/indicators/pce_core_yoy.json"
import payroll from "../public/data/indicators/payems_diff.json"
import unrate from "../public/data/indicators/unrate.json"
import rate from "../public/data/dff.json"
const paths={
 chart:"M3 3v18h18M6 15l4-5 4 2 6-8",
 book:"M4 4h16v17H4zM4 9h16M8 2v4m8-4v4M8 13h2m4 0h2m-8 4h2",
 cycle:"M3 7h13l-4-4m4 4-4 4M21 17H8l4-4m-4 4 4 4",
 data:"M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0",
 stack:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
 tune:"M3 6h5m4 0h9M3 17h10m4 0h4M8 3h4v6H8zM13 14h4v6h-4z",
 export:"M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6",
 expand:"M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5",
 share:"M13 4h7v7m0-7L10 14M9 6H4v14h14v-6",
 logo:"M2 20h20M3 7l9-5 9 5H3M5 10v7m5-7v7m4-7v7m5-7v7"
}
export function I({id}:{id:keyof typeof paths}){return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={paths[id]}/></svg>}
export const pages=["政策效果","议息分析","历史周期"]
export function Rail({page,go,bundle,open}:{bundle:Bundle;open:(id:string)=>void;page:number;go:(i:number)=>void}){
const latest=latestBrief(bundle.meetings,bundle.chairs);return <aside className="rail"><div className="brand"><I id="logo"/><div>Fed Policy<small>EXPLORER</small></div></div>
<div className="section-name">研究工作区</div>
<nav>{(["chart","book","cycle"] as const).map((id,i)=><button key={id} aria-current={page===i?"page":undefined} onClick={()=>go(i)}><I id={id}/>{pages[i]}</button>)}</nav>
{latest&&<button className="decision" onClick={()=>open(latest.meeting.id)}>最新决议 · {latest.meeting.end.slice(5)}<b>{latest.decision}</b>{latest.range}<span>阅读会议摘要　→</span></button>}
<div className="foot"><span>美联储政策研究</span><br/>各项数据独立更新</div></aside>}
const cards=[
 ["有效联邦基金利率",rate.points,"#007c72","%"],["核心 PCE 同比",pce.points,"#4565b1","%"],["失业率",unrate.points,"#9358a1","%"],["新增非农人数",payroll.points,"#bd6721","千人"]
] as const
export function Stats(){return <section className="strip">{cards.map(([name,rows,color,unit],i)=>{
const pts=rows.filter(p=>typeof p[1]==='number').slice(i===0?-750:-36)
const vals=pts.map(p=>Number(p[1])),min=Math.min(...vals),max=Math.max(...vals)
const val=vals.at(-1)!,last=pts.at(-1)!,d=val-vals.at(-2)!
const x=(n:number)=>n*100/(vals.length-1),y=(v:number)=>33-(v-min)*29/(max-min||1)
const line=vals.map((v,n)=>x(n).toFixed(1)+','+y(v).toFixed(1)).join(" ")
return <article key={name} title={i===0?"近 750 个有效交易日":"近 36 期有效观测"}><span>{name}</span>
<div><b>{val.toFixed([2,2,1,0][i])}<em>{unit}</em></b>
<svg viewBox="0 0 104 38" width="90" height="38"><defs><linearGradient id={'fill'+i} x2="0" y2="1"><stop stopColor={color} stopOpacity=".2"/><stop offset="1" stopColor={color} stopOpacity="0"/></linearGradient></defs>
{i===3?vals.map((v,n)=><path key={n} stroke={v>=0?color:"#8897a7"} strokeWidth="1.9" d={'M'+x(n)+' '+y(0)+'V'+y(v)}/>):<><polygon points={'0,38 '+line+' 100,38'} fill={'url(#fill'+i+')'}/><polyline points={line} stroke={color} strokeWidth="1.7" fill="none"/><circle cx="100" cy={y(val)} r="2.5" fill={color}/></>}</svg></div>
<small>{String(last[0]).slice(0,i===0?10:7)}　{Math.abs(d)<.00001?'较上期持平':(d>0?'↑ ':'↓ ')+(i===3?Math.abs(d)+' 千人':Math.round(Math.abs(d)*100)+' bp')}</small></article>})}</section>}

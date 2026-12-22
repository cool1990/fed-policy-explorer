import {useState} from "react"
import market from "./market.json"
import rows from "./press.json"
import info from "./conference.json"
const exchanges=info.exchanges.map(([start,question,answer],i)=>{
 const end=info.exchanges[i+1]?.[0]??rows.length
 return {name:rows[question][0].split(".")[0],question:rows.slice(question,answer),reply:rows.slice(answer,end),host:rows.slice(start,question)}
})
const cuts=info.cuts
const opening=cuts.slice(1).map((end,i)=>rows.slice(cuts[i],end))
export default function Press(){
 const [qa,toggle]=useState(false)

 const [mode,set]=useState(0),[q,search]=useState("") 
 const minutes=market.minutes
 const match=(part:string[][])=>part.flat().join(" ").toLowerCase().includes(q.trim().toLowerCase())
 function paragraph(part:string[][]){
 const zh=part.map(r=>/[。？！：；…]$/.test(r[1])?r[1]:r[1]+"。").join("")
 return <div className="parallel">{mode!==2&&<p lang="en">{part.map(r=>r[0]).join(" ")}</p>}{mode!==1&&<p>{zh}</p>}</div>
 }
 const answers=exchanges.filter(x=>match([...x.question,...x.reply]))
 return <section className="sources transcript"><h2>{info.chair}记者会　<small>{info.date}</small></h2>
 <p>{info.intro}</p>
 <div className="presets">{["中英对照","英文原文","中文译文"].map((t,i)=><button key={i} aria-pressed={mode===i} onClick={()=>set(i)}>{t}</button>)}<input type="search" placeholder="搜索记者或关键词" value={q} onChange={e=>search(e.target.value)}/><a target="_blank" rel="noreferrer" href={"https://www.federalreserve.gov/mediacenter/files/FOMCpresconf"+info.date.replaceAll("-","")+".pdf"}>官方原文 PDF ↗</a></div>
 <small>中文为机器辅助翻译，未经逐句校订，引用请核对英文。英文已整理分页与分数字符。</small>
 <div className="presets chapter"><button aria-pressed={!qa} onClick={()=>toggle(false)}>主席讲话正文</button><button aria-pressed={qa} onClick={()=>toggle(true)}>记者问答 · {answers.length}</button></div>
 <div className="proseFlow">
 {qa?answers.map(({name,question,reply,host})=><article key={name}>
 <h3>记者提问 · {name}</h3>{paragraph(question)}
 <h4>{info.chair}回答</h4>{paragraph(reply)}
 {host.length>0&&<details><summary>主持人串场</summary>{paragraph(host)}</details>}</article>):
 opening.filter(match).map((part,i)=><article key={i}>{paragraph(part)}</article>)}
 {(qa?!answers.length:!opening.some(match))&&<p>本部分没有匹配内容，可切换到另一部分查找。</p>}
 </div>
 {minutes&&<h3><a href={minutes} target="_blank" rel="noreferrer">{info.date}会议纪要 · 美联储全文 ↗</a></h3>}</section>
}

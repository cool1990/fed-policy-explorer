import {useState} from "react"
import archive from "./officials.json"
import notes from "./notes.json"

const roles:Record<string,string>={
 Bowman:"米歇尔·鲍曼（监管副主席）",Barr:"迈克尔·巴尔（理事）",Cook:"丽莎·库克（理事）",Waller:"克里斯托弗·沃勒（理事）",Jefferson:"菲利普·杰斐逊（副主席）",Warsh:"凯文·沃什（主席）",
 Logan:"洛根（达拉斯联储主席）",Williams:"威廉姆斯（纽约联储主席）",Hammack:"哈马克（克利夫兰联储主席）",Goolsbee:"古尔斯比（芝加哥联储主席）",Musalem:"穆萨莱姆（圣路易斯联储主席）"
}
export default function Officials(){
 const [kind,setKind]=useState("全部")
 const list=archive.items.filter(r=>kind==="全部"||r.kind===kind)
 return <section><h2>官员发言 <select aria-label="发言类型" value={kind} onChange={e=>setKind(e.target.value)}>
 {["全部",...new Set(archive.items.map(r=>r.kind))].map(k=><option key={k}>{k}</option>)}</select></h2>
 <div className="talks">{list.map(r=>{
 const note=(notes as Record<string,string[]>)[r.url]
 const name=note?.[1]||roles[r.name.split(" ").at(-1)!]||r.name
 const stance=note?.[4]||"待研判"
 return <a key={r.url} href={r.url} target="_blank" rel="noreferrer"><div>
 <time>{r.time}{r.time.length>10?" 美东发布":""}</time>　<strong>{name}</strong>　{r.kind} · {r.source}　<em className={stance==="偏鹰"?"hawk":""}>{stance}</em>
 <div title={r.title}>{note?.[2]||r.title} ↗</div>
 {note&&<p>{note[3]}</p>}
 </div></a>
 })}</div>
 <details><summary>共 {list.length} 条 · 来源与更新状态</summary>
 <p>优先展示原始发布页。仅有日期时不推断发言时刻。鹰鸽解读仅针对本次发言，未核读的内容保留原标题。媒体补录不参与定时抓取。</p>
 {Object.entries(archive.status).map(([key,value])=><p key={key}>{key} · {value}</p>)}</details></section>
}

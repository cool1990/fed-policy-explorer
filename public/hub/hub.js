const $=s=>document.querySelector(s), base='./api/v1/', repo='https://github.com/cool1990/Macro-Data-Hub/actions'
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
async function get(k){const res=await fetch(base+k+'.json');if(!res.ok)throw Error(k);return res.json()}
const link=(url,label)=>/^https:\/\//.test(url)?'<a target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(label)+' ↗</a>':''
const fmt=v=>Number(v).toLocaleString('zh-CN',{maximumFractionDigits:4})
const badge=(s,w=false)=>'<em class="'+(w?'warn':'')+'">'+esc(s)+'</em>'
const table=(heads,rows)=>'<thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody>'
function plot(points,large=false){
 const y=points.map(x=>x[1]),a=Math.min(...y),b=Math.max(...y),w=large?620:116,h=large?164:35
 const coords=y.map((v,i)=>[3+i*(w-6)/Math.max(1,y.length-1),h-4-(v-a)*(h-8)/(b-a||1)].join(',')).join(' ')
 return '<svg role="img" aria-label="走势" width="'+(large?'100%':w)+'" viewBox="0 0 '+w+' '+h+'"><polygon points="3,'+h+' '+coords+' '+(w-3)+','+h+'" fill="#e0f4ee"/><polyline points="'+coords+'" fill="none" stroke="#008476" stroke-width="2"/></svg>'
}
async function init(){
 const [data,status,meet,official,notes,press,conf,sources,pack]=await Promise.all(['directory','status','fed/history/meetings','fed/officials','fed/notes','fed/press','fed/conference','fed/sources','fed/package'].map(get))
 const meetings=meet.reverse().map(x=>({...x,group:({hike:'加息',cut:'降息',hold:'维持'})[x.decision]||'其他',label:x.end+' '+x.title}))
 const talks=official.items.map(x=>{const [time,name,title,summary]=notes[x.url]||[];return {...x,group:x.kind,label:title||x.title,name:name||x.name,time:time||x.time,summary}})
 const checks=Object.entries(status.sources).map(([label,x])=>({...x,label,group:x.status==='ok'?'正常':'需关注'}))
 for(const [label,val] of Object.entries(official.status))checks.push({label,group:val==='正常'?'正常':'需关注',status:val})
 for(const [slot,[key,end,state]] of Object.entries(sources))if(state)checks.push({label:key,group:'需关注',end,status:state==='observation'?'日报备用源':state})
 const warn=checks.filter(x=>x.group==='需关注').length
 $('#stamp').textContent='采集记录更新于 '+status.checked_at.slice(0,16).replace('T',' ')+' UTC · 各渠道独立更新'
 $('#cards').innerHTML=[['指标序列',data.length,'金融 · 经济 · 资产价格'],['会议档案',meet.length,pack.counts.minutes+' 场含纪要文本'],['官员发言',talks.length,'收录至 '+talks[0]?.time.slice(0,10)],['需关注',warn,'异常或使用备用源']].map(([s,n,t])=>'<article>'+s+'<b>'+n+'</b><small>'+t+'</small></article>').join('')
 const tabs=['指标库','议息会议','官员发言','记者会','更新记录'],lists=[data,meetings,talks,[{label:conf.date+' '+conf.chair,group:'中英对照'}],checks]
 const input=$('input'),select=$('select'),dialog=$('dialog'),detail=$('#detail')
 let tab=0,page=0,visible=[]
 function switchTo(i){
  tab=i;page=0;input.value='';input.placeholder=['搜索名称、代码或来源','搜索年份、日期或标题','搜索官员或发言','搜索会议日期','搜索渠道或代码'][i]
  $('nav').innerHTML=tabs.map((v,j)=>'<button class="'+(j===i?'on':'')+'">'+v+'</button>').join('')
  select.innerHTML='<option value="">全部分类</option>'+[...new Set(lists[i].map(x=>x.group))].map(v=>'<option>'+esc(v)+'</option>').join('')
  render()
 }
 function render(){
  const filtered=lists[tab].filter(x=>(!select.value||x.group===select.value)&&JSON.stringify(x).toLowerCase().includes(input.value.trim().toLowerCase()))
  visible=filtered.slice(page*15,page*15+15)
  $('#count').textContent=filtered.length+' 条'
  const heads=[['指标名称','分类','最新值','近 30 期','观测日期','频率','来源状态'],['结束日期','决议','变动 bp','声明','纪要'],['时间（美东）','官员','标题','类型'],['会议','资料','双语段落数'],['渠道','状态','最新日期','记录数','详情']][tab]
  $('table').innerHTML=table(heads,visible.map((x,j)=>{
   const btn=v=>'<button class="link" data-row="'+j+'">'+esc(v)+'</button>'
   if(tab===0)return [btn(x.label)+'<small>'+esc(x.id)+'</small>',x.group,'<b>'+fmt(x.tail.at(-1)[1])+'</b> '+esc(x.unit),plot(x.tail),x.tail.at(-1)[0],esc(x.freq),badge(x.state,x.warning)]
   if(tab===1)return [btn(x.end),x.group,x.delta_bp??'—',x.has_statement_text?'已收录':'—',x.has_minutes_text?'已收录':'—']
   if(tab===2)return [esc(x.time),esc(x.name),btn(x.label.slice(0,39)+(x.label.length>39?'…':'')),esc(x.kind)]
   if(tab===3)return [btn(x.label),x.group,press.length]
   return [esc(x.label),badge(x.group,x.group!=='正常'),esc(x.end||'—'),x.count??'—',esc(x.error||x.status)]
  }))
  $('#pages').innerHTML=(filtered.length>15?'<button '+(!page?'disabled':'')+'>上一页</button> '+(page+1)+' / '+Math.ceil(filtered.length/15)+' <button '+((page+1)*15>=filtered.length?'disabled':'')+'>下一页</button>':'')+(!filtered.length?'没有匹配结果':'')+(tab===4?link(repo,'查看采集运行日志'):'')
 }
 $('nav').onclick=e=>{if(e.target.matches('button'))switchTo([...$('nav').children].indexOf(e.target))}
 input.oninput=select.onchange=()=>{page=0;render()}
 $('#pages').onclick=e=>{if(e.target.matches('button')){page+=e.target.textContent==='上一页'?-1:1;render()}}
 $('table').onclick=async e=>{
  const x=visible[e.target.dataset.row];if(!x)return
  dialog.showModal();detail.textContent='读取中…'
  try{
   let html='<h2>'+esc(x.label)+'</h2>'
   if(tab===0){
    const p=(await get(x.path)).points.filter(r=>Number.isFinite(r[1]))
    const url=new URL(base+x.path+'.json',location.href)
    html+='<p>'+esc(x.id)+' · '+esc(x.unit)+' · '+esc(x.freq)+' · '+p.length+' 个有效观测</p>'+plot(p.slice(-120),true)+'<small>最近 '+Math.min(120,p.length)+' 期 · 完整范围 '+p[0][0]+' 至 '+p.at(-1)[0]+'</small><p>'+esc(x.note)+' '+link(x.source,'原始来源')+'</p><p>'+link(url.href,'JSON 接口')+'　<a download href="'+url.href+'">下载 JSON</a></p><table>'+table(['观测日期','数值'],p.slice(-12).reverse().map(([d,v])=>[d,fmt(v)]))+'</table>'
   }else if(tab===1){
    html+='<p>'+esc(x.start)+' 至 '+esc(x.end)+' · '+x.group+'</p>'+x.documents.map(d=>link(d.url,(({statement:'声明',minutes:'纪要',press_conference:'记者会',implementation_note:'实施说明',sep:'经济预测'})[d.type]||d.type)+' '+d.title)+' ').join(' ')
    if(pack.files['history/docs/'+x.id+'.json']){
     const doc=await get('fed/history/docs/'+x.id)
     for(const [k,v] of Object.entries(doc.texts))if(v?.length)html+='<details><summary>'+esc(({statement:'声明',minutes:'纪要',policy_actions:'政策行动'})[k]||k)+'</summary>'+v.map(t=>'<p>'+esc(t)+'</p>').join('')+'</details>'
    }
   }else if(tab===2)html+='<b>'+esc(x.name)+'</b><p>'+esc(x.summary||'暂无中文摘要')+'</p>'+link(x.url,x.source)
   else html+='<p>机器辅助翻译 · '+link('https://www.federalreserve.gov/mediacenter/files/FOMCpresconf'+conf.date.replaceAll('-','')+'.pdf','官方 PDF')+'</p>'+conf.cuts.slice(1).concat(conf.exchanges.map((v,i)=>conf.exchanges[i+1]?.[0]??press.length)).map((end,i,ends)=>{const start=ends[i-1]||0;return '<p>'+esc(press.slice(start,end).map(r=>r[0]).join(' '))+'</p><p>'+esc(press.slice(start,end).map(r=>r[1]).join(''))+'</p>'}).join('')
   detail.innerHTML=html
  }catch{detail.textContent='资料加载失败，请稍后重试。'}
 }
 switchTo(0)
}
init().catch(()=>$('#stamp').textContent='数据包加载失败，请刷新重试。')

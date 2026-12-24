"""Build the static public data directory after the site build."""
import json,sys,shutil
from pathlib import Path
a=Path(sys.argv[1])/'api/v1'
out=Path('dist/hub/api/v1')
def read(k):
    return json.loads((a/(k+'.json')).read_bytes())
def save(k,d):
    p=out/(k+'.json')
    p.parent.mkdir(parents=True,exist_ok=True)
    p.write_text(json.dumps(d,ensure_ascii=False,allow_nan=False,separators=(',',':')))
for k in ('series','fed'):
    shutil.copytree(a/k,out/k,dirs_exist_ok=True)
status=read('status')
save('status',status)
catalog=read('catalog')
directory=[]
for key,m in catalog.items():
    path='series/'+key
    item=read(path)
    assert item['id']==key
    m['path']=path
for item in read('fed/history/indicators'):
    key=item['id']
    if key in catalog or not item['available']:continue
    item.update(path='fed/history/indicators/'+key,group='price' if key=='sp500' else 'financial' if key=='nfci' else 'economic',source='https://fred.stlouisfed.org/series/'+item['series'] if key!='sp500' else '')
    catalog[key]=item
market=read('fed/market')
save('dxy',{'points':market['charts']['usd'][0]})
catalog['dxy']=dict(name='美元指数 DXY',unit='点',frequency='snapshot',path='dxy',group='price',description='日报备用源使用记录日，可能与交易日不同。')
for key,m in catalog.items():
    pts=[r for r in json.loads((out/(m['path']+'.json')).read_bytes())['points'] if r[1]!=None]
    assert pts and all(p[0]<q[0] for p,q in zip(pts,pts[1:]))
    state={'ok':'采集正常','retained':'沿用旧值'}.get(status['sources'].get(key,{}).get('status'),'未单独检查')
    if key=='dxy':state={'observation':'日报备用源','retained':'沿用旧值'}.get(read('fed/sources')['usd0'][-1],'市场日线')
    if m['group']=='expectations':state='本地同步'
    group=dict(economic='经济数据',price='资产价格',financial='金融数据',liquidity='流动性',policy='政策利率',expectations='利率预期')[m['group']]
    freq=dict(daily='日',monthly='月',weekly='周',trading_day='交易日',snapshot='快照').get(m['frequency'],m['frequency'])
    directory.append(dict(id=key,label=m['name'],unit=m['unit'],path=m['path'],tail=pts[-30:],group=group,freq=freq,state=state,warning=state in ('沿用旧值','日报备用源'),note=m.get('description',''),source=m.get('source','')))
save('directory',directory)
print('directory',len(directory))

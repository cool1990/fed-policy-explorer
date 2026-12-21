"""Refresh public snapshots. Only --obsidian reads local notes."""
import datetime as dt
import json, math, re, subprocess, sys
from pathlib import Path
from xml.etree import ElementTree
from email.utils import parsedate_to_datetime
from zoneinfo import ZoneInfo

file = Path('src/market.json')
fed = 'https://www.federalreserve.gov'
dashboard = 'https://cool1990.github.io/Invest_Dashboard_V2/data/macro/dashboard.json'

def fetch(url):
    return subprocess.check_output(['curl','-fsSL','--max-time','35','--retry','1',url])

def sync_notes(data):
    root = Path.home()/'Obsidian/整理箱/日更'
    keys = ['下次会议EFFR','年底EFFR','明年底EFFR']
    found = {}
    for path in sorted(root.glob('宏观数据表_20*.md')):
        daily = {}
        for line in path.read_text().splitlines():
            a = [v.strip() for v in line.split('|')]
            if len(a)<6 or a[1] not in keys or not re.fullmatch(r'20\d\d-\d\d-\d\d',a[4]): continue
            date = dt.date.fromisoformat(a[4])
            if not '2026-10-02'<=a[4]<=min(path.stem[-10:],dt.date.today().isoformat()): continue
            try: rate = float(a[2].rstrip('%'))
            except ValueError: continue
            if 0<=rate<15: daily.setdefault(date.isoformat(),{})[a[1]]=rate
        for day,row in daily.items():
            if len(row)==3: found[day]=[row[k] for k in keys]
    if not found: raise ValueError('No complete note rows')
    history={day:v for day,*v in data['hist']}
    history.update(found)
    data['hist']=[[day,*v] for day,v in sorted(history.items())]
    print('Obsidian',len(found),'merged',len(history),max(history))

def macro(data):
    d=json.loads(fetch(dashboard))
    if d['asof']<data['asof']: raise ValueError('older dashboard')
    charts={}
    for k,series in data['charts'].items():
        charts[k]=[]
        for i,old in enumerate(series):
            src=d['charts'][k]['series'][i]
            if src['name']!=data['labels'][k][i]: raise ValueError(k+' changed definition')
            rows=[[dt.date.fromisoformat(t).isoformat(),v] for t,v in src['data'] if isinstance(v,(int,float)) and math.isfinite(v)][-62:]
            if len(rows)<2 or rows[-1][0]<old[-1][0] or [r[0] for r in rows]!=sorted(set(r[0] for r in rows)): raise ValueError(k)
            charts[k].append(rows)
    data.update(charts=charts,asof=d['asof'])

def speeches(data):
    rows={r[2]:r for r in data['sp']}
    for x in ElementTree.fromstring(fetch(fed+'/feeds/speeches.xml')).findall('./channel/item'):
        link=x.findtext('link','')
        if re.fullmatch(fed+r'/newsevents/speech/[a-z]+\d{8}[a-z]\.htm',link):
            stamp=parsedate_to_datetime(x.findtext('pubDate')).astimezone(ZoneInfo('America/New_York'))
            rows[link]=[stamp.strftime('%Y-%m-%d %H:%M'),x.findtext('title'),link]
    data['sp']=sorted(rows.values(),reverse=True)[:12]

def minutes(data):
    html=fetch(fed+'/monetarypolicy/fomccalendars.htm').decode()
    path='/monetarypolicy/fomcminutes20261209.htm'
    if 'href="'+path+'"' in html and b'Minutes of the Federal Open Market Committee' in fetch(fed+path):
        data['minutes']=fed+path

if __name__=='__main__':
    data=json.loads(file.read_text())
    if '--obsidian' in sys.argv: sync_notes(data)
    else:
        for fn in (macro,speeches,minutes):
            try: fn(data)
            except Exception as e: print('::warning::Retained',fn.__name__,e)
    assert data['sp'] and data['hist'] and all(len(r)==4 and all(math.isfinite(v) for v in r[1:]) for r in data['hist'])
    file.write_text(json.dumps(data,ensure_ascii=False,allow_nan=False,separators=(',',':'))+'\n')

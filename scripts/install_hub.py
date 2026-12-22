"""Verify the complete data package before changing any site inputs."""
import hashlib, json, re, sys
from pathlib import Path

def check(ok, label):
    if not ok:
        raise ValueError(label)

def prepare(root):
    manifest = json.loads((root/'package.json').read_bytes())
    baseline = json.loads(Path('src/conference.json').read_bytes())['date']
    check(manifest['version']==1 and manifest['press_date']>=baseline,'unsupported conference or schema')
    targets = {k+'.json':Path('src')/('lib' if k in ('summaries','statementTranslations','vintages') else '')/(k+'.json')
               for k in ('summaries','statementTranslations','vintages','market','notes','officials','press','conference')}
    targets.update({'history/'+str(p.relative_to('public/data')):p for p in Path('public/data').rglob('*.json')})
    for name in manifest['files']:
        if re.fullmatch(r'history/docs/\d{4}-\d{2}-\d{2}\.json',name):
            targets[name] = Path('public/data/docs')/Path(name).name
    outputs = {}
    for name,path in targets.items():
        raw = (root/name).read_bytes()
        check(hashlib.sha256(raw).hexdigest()==manifest['files'][name],name)
        new = json.loads(raw)
        old = json.loads(path.read_bytes()) if path.exists() else {}
        if name in ('summaries.json','statementTranslations.json','notes.json'):
            check(set(old)<=set(new),name)
        if name=='history/meetings.json':
            check({r['id'] for r in old}<={r['id'] for r in new},name)
        if name.startswith('history/docs/'):
            check(new['id']==path.stem and all(new['texts'].get(k) for k,v in old.get('texts',{}).items() if v),name)
        if name=='vintages.json':
            for k,rows in old.items():
                check({r['cutoff'] for r in rows}<={r['cutoff'] for r in new[k]},k)
        if name=='press.json':
            check((manifest['press_date']>baseline or len(new)>=len(old)) and all(len(r)==2 and all(r) for r in new),name)
        if name=='conference.json':
            check(new['date']==manifest['press_date'] and new['exchanges'] and new['cuts'][-1]==new['exchanges'][0][0],name)
        if name=='officials.json': check(len(new['items'])>=len(old['items']),name)
        if name=='market.json':
            check(new['labels']==old['labels'] and new['hist'][-1][0]>=old['hist'][-1][0],name)
        if isinstance(old,dict) and old.get('points'):
            check({r[0] for r in old['points'] if r[1]!=None}<={r[0] for r in new['points'] if r[1]!=None},name)
        outputs[path]=raw
    return outputs

if __name__=='__main__':
    try:
        outputs = prepare(Path(sys.argv[1])/'api/v1/fed')
    except (OSError,ValueError,KeyError,IndexError,TypeError) as e:
        if '--fallback' not in sys.argv: raise
        print('::warning::使用站内快照',e)
    else:
        for path,raw in outputs.items(): path.write_bytes(raw)
        package = Path(sys.argv[1])/'api/v1/fed/package.json'
        Path('public/hub.json').write_text(json.dumps({
            'package_sha256':hashlib.sha256(package.read_bytes()).hexdigest(),
            'inputs':len(outputs)
        }))
        print('Hub verified',len(outputs))

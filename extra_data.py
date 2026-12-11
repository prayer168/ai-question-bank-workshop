import pathlib,json,base64
p=pathlib.Path('site'); data={}
for k in ['master_bank','error_bank']:
 data[k]=json.loads((p/(k+'.json')).read_text(encoding='utf-8'))
for k in ['kahoot','wayground']:
 data[k]=base64.b64encode((p/'downloads'/f'{k}-official-2026-12-11.xlsx').read_bytes()).decode()
(p/'extra-data.js').write_text('const EXTRA='+json.dumps(data,ensure_ascii=False)+';',encoding='utf8')

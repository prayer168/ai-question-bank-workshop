import json,pathlib
p=pathlib.Path('.')
d={x:json.loads((p/'content'/f'{x}.json').read_text(encoding='utf8')) for x in ['slides','prompts','diagnostic']}
(p/'site/data.js').write_text('const DATA='+json.dumps(d,ensure_ascii=False)+';',encoding='utf8')

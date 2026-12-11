from pathlib import Path
import json,re
s=Path('site/downloads/六學科原創教材與題庫.md').read_text(encoding='utf8')
items=[]
pattern=re.compile(r'^\d+\.\s*(.*?)\s+A\s+(.*?)\s+B\s+(.*?)\s+C\s+(.*?)\s+D\s+(.*?)[。. ]\s*答案\s*([ABCD])；(.*)$')
for group,block in enumerate(re.split(r'(?m)^## ',s)[1:],1):
 lines=block.strip().splitlines();title=lines[0];subject=title.split('：')[0];material=next(x.removeprefix('教材：') for x in lines if x.startswith('教材：'));questions=[x for x in lines if re.match(r'^\d+\.',x)];bank=[]
 for i,line in enumerate(questions,1):
  m=pattern.match(line)
  if not m:raise ValueError(f'無法解析 {title}: {line}')
  q,a,b,c,d,answer,explanation=m.groups()
  bank.append({'id':f'S{group:02}Q{i:02}','question':q,'options':[a,b,c,d],'correct_index':'ABCD'.index(answer)+1,'source':f'六學科原創教材與題庫.md｜{title}','evidence':material,'explanation':explanation,'objective':f'依{title}教材理解及應用；由教師具體化','cognitive_level':'待教師確認','time_seconds':30,'status':'DRAFT'})
 assert len(bank)==5
 items.append({'title':title,'subject':subject,'material':material,'questions':questions,'bank':bank})
assert len(items)==6
Path('site/subjects-data.js').write_text('const SUBJECTS='+json.dumps(items,ensure_ascii=False)+';',encoding='utf8')
Path('site/downloads/六領域題庫範例.json').write_text(json.dumps(items,ensure_ascii=False,indent=2),encoding='utf8')
for item in items:
 print(item['subject'],[(q['id'],q['correct_index'],q['options'][q['correct_index']-1]) for q in item['bank']])

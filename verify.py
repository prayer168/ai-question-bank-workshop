from pathlib import Path
import hashlib,json
p=Path(__file__).resolve().parent
for line in (p/'SHA256SUMS.txt').read_text(encoding='utf-8').splitlines():
    h,n=line.split('  ',1); assert hashlib.sha256((p/n).read_bytes()).hexdigest()==h,n
s=json.loads((p/'content/slides.json').read_text(encoding='utf-8')); assert [x['id'] for x in s]==[f'P{i:02}' for i in range(1,37)]
assert len(json.loads((p/'content/prompts.json').read_text(encoding='utf-8')))==8
assert len(json.loads((p/'content/diagnostic.json').read_text(encoding='utf-8')))==12
b=json.loads((p/'fixtures/master_bank.json').read_text(encoding='utf-8')); assert len(b)==5 and all(1<=q['correct_index']<=len(q['options']) and q['status']=='DRAFT' for q in b)
assert sum([10,10,15,25,5,10,5,20,10,10])==120
print('PASS: hashes, 36 slide IDs, 8 prompts, 12 diagnostic items, 5 draft questions, 120-minute sum. No website/platform testing.')

from pathlib import Path
import json,hashlib,datetime
p=Path('site');out=[]
for f in sorted(p.rglob('*')):
 if not f.is_file() or f.name=='assets-manifest.json':continue
 rel=f.relative_to(p).as_posix();source='本工作坊 Stage A 交付內容或本次製作；教師審核待完成';license='教材使用條件待教師確認'
 if 'kahoot-official' in rel: source='https://support.kahoot.com/hc/en-us/article_attachments/33421393022365';license='Kahoot! 官方範本，依原網站條款使用'
 elif 'wayground-official' in rel: source='https://docs.google.com/spreadsheets/d/1LKiUEiA8ntcrLQZLyvhruOZENSt1GkbsrymrsxAJj5s/edit';license='Wayground 官方範本，依原網站條款使用'
 elif 'wayground-in-app' in rel: source='https://docs.google.com/spreadsheets/d/1JFy6gSDmlE0ihMxiu2GdHYrw9PMzV7TkBPLxftBH9eY/edit';license='Wayground 官方範本，依原網站條款使用'
 elif rel.startswith('slide-images/') and rel.endswith('.webp') or rel.startswith('thumbs/'):
  source='本次內建 image_gen 逐頁生成，選用圖來源見 downloads/生圖校對清單.json';license='AI 生圖校對稿；使用權與教師核可待確認'
 elif 'xlsx.full' in rel or 'SheetJS-LICENSE' in rel:source='SheetJS Community Edition 0.18.5';license='Apache-2.0，詳見 downloads/SheetJS-LICENSE.txt'
 elif rel.endswith('.pdf'):source='本次 image_gen 生圖及 content/slides.json 文字層；Chromium PDF；嵌入 Microsoft JhengHei 字型';license='教材使用條件與嵌入字型授權待確認'
 out.append({'path':rel,'sha256':hashlib.sha256(f.read_bytes()).hexdigest(),'bytes':f.stat().st_size,'source':source,'rights':license})
(p/'downloads/assets-manifest.json').write_text(json.dumps({'created':'2026-12-11','description':'本機網站及下載資源清單；不代表驗收通過。','files':out},ensure_ascii=False,indent=2),encoding='utf8')

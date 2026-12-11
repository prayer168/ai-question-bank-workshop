from pathlib import Path
from PIL import Image
import shutil
root=Path('site');full=root/'slide-images';small=root/'thumbs';full.mkdir(exist_ok=True);small.mkdir(exist_ok=True)
for f in sorted(Path('tests/slides').glob('P*.png')):
 shutil.copyfile(f,full/f.name)
 im=Image.open(f).convert('RGB');im.thumbnail((320,180));im.save(small/(f.stem+'.webp'),'WEBP',quality=80)
p=root/'index.html';s=p.read_text(encoding='utf8');old='<div id="stage"><small id="slot"></small><h3 id="title"></h3><p id="text"></p><small id="number"></small></div>';new='<div id="stage"><img id="slideImage" alt=""><small id="slot" hidden></small><h3 id="title" hidden></h3><p id="text" hidden></p></div><p id="number" role="status"></p>';assert old in s;s=s.replace(old,new);p.write_text(s,encoding='utf8')
p=root/'app.js';s=p.read_text(encoding='utf8');s=s.replace("$('#title').textContent=s.title;", "$('#slideImage').src='slide-images/'+s.id+'.png';$('#slideImage').alt=s.id+' '+s.title+'：'+s.screen_text;$('#title').textContent=s.title;");s=s.replace("b.textContent=s.id+' '+s.title;b.onclick=()=>show(i);", "let img=document.createElement('img');img.src='thumbs/'+s.id+'.webp';img.alt='';let label=document.createElement('span');label.textContent=s.id+' '+s.title;b.append(img,label);b.onclick=()=>show(i);");p.write_text(s,encoding='utf8')

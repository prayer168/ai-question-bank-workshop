const $=s=>document.querySelector(s);let p=0;
const practicePromptLink = $('#practicePromptLink');
practicePromptLink.addEventListener('click', () => {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
});
function show(n){p=Math.max(0,Math.min(35,n));const s=DATA.slides[p];updatePracticePromptLink(practicePromptLink,s.id);$('#slideImage').src='slide-images/'+s.id+'.webp';$('#slideImage').alt=s.id+' '+s.title+'：'+s.screen_text;$('#title').textContent=s.title;$('#text').textContent=s.screen_text;$('#slot').textContent=s.slot;$('#number').textContent=s.id+' / 36';$('#page').value=p+1;$('#note').textContent=s.speaker_note;$('#transcriptText').textContent=s.id+' '+s.title+'：'+s.screen_text}function thumbs(){const term=$('#search').value.toLowerCase();$('#thumbs').replaceChildren();DATA.slides.forEach((s,i)=>{if((s.id+s.title+s.screen_text).toLowerCase().includes(term)){let b=document.createElement('button');let img=document.createElement('img');img.src='thumbs/'+s.id+'.webp';img.alt='';let label=document.createElement('span');label.textContent=s.id+' '+s.title;b.append(img,label);b.onclick=()=>show(i);$('#thumbs').append(b)}})}$('#prev').onclick=()=>show(p-1);$('#next').onclick=()=>show(p+1);$('#page').onchange=e=>show((Number(e.target.value)||1)-1);$('#full').onclick=()=>$('#player').requestFullscreen?.();$('#toggle').onclick=()=>{$('#thumbs').hidden=!$('#thumbs').hidden;thumbs()};$('#search').oninput=()=>{$('#thumbs').hidden=false;thumbs()};document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowRight')show(p+1);if(e.key==='ArrowLeft')show(p-1);if(e.key==='Home')show(0);if(e.key==='End')show(35)});show(0);thumbs();
async function copy(t){try{await navigator.clipboard.writeText(t);return true}catch{let a=document.createElement('textarea');a.value=t;a.setAttribute('aria-label','請按 Ctrl+C 複製');document.body.append(a);a.focus();a.select();alert('無法自動複製，請按 Ctrl+C 複製已選取文字。')}}$('#make').onclick=()=>{const count=Number($('#count').value),type=$('#type').value.trim();if(!Number.isInteger(count)||count<1||count>100){$('#combined').value='請填入 1 到 100 的整數題數。';return}if(!type){$('#combined').value='請填入題型。';return}const tasks=DATA.prompts.slice(0,4).map(x=>x.text);tasks[1]=tasks[1].replace('規劃2理解、2應用、1分析的五題藍圖；若教材不適合則說明並調整',count===5?'規劃2理解、2應用、1分析的五題藍圖；若教材不適合則說明並調整':`依目標與教材規劃 ${count} 題藍圖，說明認知層次分配；若教材不適合則說明並調整`);tasks[2]=tasks[2].replace('生成五道單選題',`生成 ${count} 道${type}題`);if(type!=='單選')tasks[2]=tasks[2].replace('四個互異選項且唯一正解。','題型的答案與評分方式須清楚；非單選題的平台轉換需人工調整。');$('#combined').value=['年級：'+$('#grade').value,'學科：'+$('#subject').value,'目標：'+$('#objective').value,'題數：'+count,'認知層次：'+$('#level').value,'題型：'+type,'教材：'+$('#material').value,...tasks].join('\n\n')};$('#copyCombined').onclick=()=>copy($('#combined').value);
for (const prompt of PRACTICE_PROMPTS) {
  const card = document.createElement('article');
  card.className = 'card';
  card.id = 'prompt-' + prompt.page;
  const title = document.createElement('h3');
  title.textContent = prompt.page + '｜' + prompt.title;
  title.tabIndex = -1;
  const directoryEntry = document.createElement('li');
  const directoryLink = document.createElement('a');
  directoryLink.dataset.promptPage = prompt.page;
  directoryLink.href = '#prompt-' + prompt.page + '-list';
  directoryLink.textContent = prompt.page + '｜' + prompt.title.replace(/^PR[0-9]+ /, '');
  directoryEntry.append(directoryLink);
  $('#promptDirectory ul').append(directoryEntry);
  const references = document.createElement('p');
  references.textContent = prompt.references;
  const text = document.createElement('p');
  text.className = 'practice-prompt-text';
  text.textContent = prompt.text;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = '複製純文字';
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  button.onclick = async () => {
    status.textContent = '';
    if (await copy(prompt.text)) status.textContent = '已複製';
  };
  const actions = document.createElement('div');
  actions.className = 'toolbar';
  const returnLink = document.createElement('a');
  returnLink.className = 'hero-secondary';
  returnLink.dataset.returnSlide = prompt.page;
  returnLink.href = '#slide-' + prompt.page;
  returnLink.textContent = '返回簡報';
  const directoryReturn = document.createElement('a');
  directoryReturn.className = 'hero-secondary';
  directoryReturn.dataset.returnDirectory = '';
  directoryReturn.href = '#prompt-directory';
  directoryReturn.textContent = '返回目錄';
  actions.append(button, directoryReturn, returnLink, status);
  card.append(title, references, actions, text);
  $('#promptList').append(card);
}

const names=['A 教學脈絡','B 教材證據','C 命題藍圖','D 母題庫','E 驗證修正','F 平台成果與反思'],key='blackbear-workshop-v1';let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch{}names.forEach((n,i)=>{let l=document.createElement('label');l.className='card';l.textContent=n;let t=document.createElement('textarea');t.value=saved[i]||'';let printValue=document.createElement('div');printValue.className='print-value';printValue.textContent=t.value;t.oninput=()=>{saved[i]=t.value;printValue.textContent=t.value;localStorage.setItem(key,JSON.stringify(saved))};l.append(t,printValue);$('#sheetList').append(l)});$('#export').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,answers:saved},null,2)],{type:'application/json'}));a.download='workbook.json';a.click()};$('#clear').onclick=()=>{if(confirm('確定清除本機學習單？')){localStorage.removeItem(key);location.reload()}};const distractors=[['是','否'],['可以','否'],['自行補造','標未知','省略來源'],['不可以','可以'],['是','否'],['是','否'],['依記憶猜測','核對當日官方範本','沿用舊規格'],['是','否'],['可以','否'],['是','否'],['可以','否'],['直接發布','逐題預覽比對','刪除母題庫']];DATA.diagnostic.forEach((x,i)=>{let c=document.createElement('article');c.className='card';let h=document.createElement('h3');h.textContent=x.id+' '+x.question;c.append(h);let group=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent='選擇答案';group.append(legend);distractors[i].forEach((v,j)=>{let label=document.createElement('label'),input=document.createElement('input');input.type='radio';input.name=x.id;input.value=v;label.append(input,document.createTextNode(' '+v));group.append(label)});let b=document.createElement('button'),feedback=document.createElement('p');b.textContent='檢查答案';feedback.setAttribute('role','status');b.onclick=()=>{let chosen=group.querySelector('input:checked');feedback.textContent=chosen?(chosen.value===x.answer?'答對了。':'再想一想。')+' 正確答案：'+x.answer+'。'+x.explanation:'請先選擇答案。'};c.append(group,b,feedback);$('#questions').append(c)});
let timer=null;$('#auto').onclick=()=>{if(timer){clearInterval(timer);timer=null;$('#auto').textContent='自動播放'}else{timer=setInterval(()=>{if(p>=35){clearInterval(timer);timer=null;$('#auto').textContent='自動播放'}else show(p+1)},30000);$('#auto').textContent='停止播放'}};$('#import').onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text());if(o.version!==1||!o.answers||typeof o.answers!=='object'||Array.isArray(o.answers)||Object.keys(o.answers).some(k=>!/^([0-5])$/.test(k)||typeof o.answers[k]!=='string'))throw Error();localStorage.setItem(key,JSON.stringify(o.answers));location.reload()}catch{alert('備份格式錯誤，未匯入')}e.target.value=''};

$('#exitFull').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen()};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.fullscreenElement)document.exitFullscreen()});
try{const selection=JSON.parse(sessionStorage.getItem('blackbear-subject-selection')||'null');if(selection&&typeof selection.subject==='string'&&typeof selection.material==='string'){$('#subject').value=selection.subject;$('#material').value=selection.material;sessionStorage.removeItem('blackbear-subject-selection')}}catch{}

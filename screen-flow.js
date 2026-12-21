/* Progressive screen navigation; original controls and stored data stay in place. */
(()=>{
  const main=document.querySelector('main'); if(!main)return;
  const originals=[...main.children].filter(x=>x.tagName==='SECTION');
  const pages=[]; const destinations={};
  let selectPrompt;
  let promptReturnLinks = [];
  let promptDirectory;
  let promptDirectoryLinks = [];
  let directoryReturns = [];
  function screen(title,nodes,anchor){
    const s=document.createElement('section'); s.className='screen';
    if(title){const h=document.createElement('h2');h.textContent=title;s.append(h)}
    for(const n of nodes)if(n)s.append(n);
    if(anchor&&!destinations[anchor]){destinations[anchor]=s;s.id=anchor}
    pages.push(s); return s;
  }
  function paginate(root,perPage=1){
    if(!root)return;
    const items=[...root.children]; if(items.length<=perPage)return;
    let page=0;
    const bar=document.createElement('div');bar.className='item-pager';
    const prev=document.createElement('button'),next=document.createElement('button'),status=document.createElement('span');
    prev.textContent='← 上一項';next.textContent='下一項 →';status.setAttribute('aria-live','polite');
    function render(){items.forEach((x,i)=>x.hidden=i<page*perPage||i>=(page+1)*perPage);prev.disabled=page===0;next.disabled=(page+1)*perPage>=items.length;status.textContent=`${page+1} / ${Math.ceil(items.length/perPage)}`}
    prev.onclick=()=>{page--;render()};next.onclick=()=>{page++;render()};bar.append(prev,status,next);root.after(bar);render();
    return id => {
      const index = items.findIndex(item => item.id === id);
      if (index < 0) return false;
      page = Math.floor(index / perPage);
      render();
      return true;
    };
  }
  if(document.querySelector('#slideImage')){
    const [hero,timeline,slides,work,cross,sheets,quiz,prompts,resources]=originals;
    screen(null,[hero],'home');screen(null,[timeline]);
    const player=slides.querySelector('#player'), toolbar=slides.querySelector('.toolbar'), details=player.querySelector('details');
    details.open=true;
    const thumbs=player.querySelector('#thumbs');
    const searchLabel=toolbar.querySelector('label');
    screen('簡報教室',[toolbar,player],'slides');
    screen('搜尋與縮圖',[searchLabel,thumbs]); thumbs.hidden=false;
    const notesButton=document.createElement('button');notesButton.textContent='文字與講師備忘';toolbar.append(notesButton);screen('投影片文字與講師備忘',[details]);notesButton.onclick=()=>showScreen(pages.findIndex(p=>p.contains(details)));
    toolbar.querySelector('#toggle').onclick=()=>{thumbs.hidden=false;showScreen(pages.findIndex(p=>p.contains(thumbs)))};
    searchLabel.querySelector('#search').addEventListener('input',()=>{thumbs.hidden=false});
    const thumbnailObserver=new MutationObserver(()=>paginateThumbs());
    let thumbnailBar;
    function paginateThumbs(){if(thumbnailBar)thumbnailBar.remove();const items=[...thumbs.children];if(!items.length)return;let n=0;thumbnailBar=document.createElement('div');thumbnailBar.className='item-pager';const a=document.createElement('button'),b=document.createElement('button'),v=document.createElement('span');a.textContent='← 上一組';b.textContent='下一組 →';function draw(){items.forEach((el,i)=>el.hidden=i<n*2||i>=n*2+2);a.disabled=n===0;b.disabled=(n+1)*2>=items.length;v.textContent=`${n+1} / ${Math.ceil(items.length/2)}`};a.onclick=()=>{n--;draw()};b.onclick=()=>{n++;draw()};items.forEach(el=>el.addEventListener('click',()=>showScreen(pages.findIndex(p=>p.contains(player)))));thumbnailBar.append(a,v,b);thumbs.after(thumbnailBar);draw()}
    thumbnailObserver.observe(thumbs,{childList:true});paginateThumbs();
    const fields=[...work.querySelector('.grid').children];
    const grid1=document.createElement('div'),grid2=document.createElement('div');grid1.className=grid2.className='fields';fields.slice(0,3).forEach(x=>grid1.append(x));fields.slice(3).forEach(x=>grid2.append(x));
    screen('命題工作站：設定目標',[work.querySelector('p:not(.eye)'),grid1],'work');
    screen('命題工作站：設定題目',[grid2]);
    screen('命題工作站：教材與提示詞',[work.querySelector('label:has(#material)'),work.querySelector('#make'),work.querySelector('#combined'),work.querySelector('#copyCombined')]);
    screen(null,[cross]);
    paginate(sheets.querySelector('#sheetList'));
    screen('教師實作學習單',[sheets.querySelector('p'),sheets.querySelector('#sheetList')],'sheets');
    // The pager was inserted after the list and follows it into the screen.
    const sheetPage=pages.at(-1),sheetPager=sheets.querySelector('.item-pager');if(sheetPager)sheetPage.append(sheetPager);
    screen('學習單備份與列印',[...sheets.children].filter(x=>!x.matches('h2,p,.grid')));
    paginate(quiz.querySelector('#questions'));const qbar=quiz.querySelector('.item-pager');screen('形成性檢核',[quiz.querySelector('p'),quiz.querySelector('#questions'),qbar],'quiz');
    promptDirectory = prompts.querySelector('#promptDirectory');
    promptDirectoryLinks = [...promptDirectory.querySelectorAll('[data-prompt-page]')];
    directoryReturns = [...prompts.querySelectorAll('[data-return-directory]')];
    promptReturnLinks = [...prompts.querySelectorAll('[data-return-slide]')];
    selectPrompt=paginate(prompts.querySelector('#promptList'));const pbar=prompts.querySelector('.item-pager');screen(prompts.querySelector('h2').textContent,[promptDirectory,prompts.querySelector('#promptList'),pbar],'prompts');
    paginate(resources.querySelector('.grid'),3);const rbar=resources.querySelector('.item-pager');screen('教師資源',[resources.querySelector('.grid'),rbar,resources.querySelector('p'),...resources.querySelectorAll(':scope > a')],'resources');
  }else if(document.querySelector('#subjectList')){
    const s=originals[0],list=s.querySelector('#subjectList');
    list.querySelectorAll('details').forEach(d=>{const paragraphs=[...d.querySelectorAll('p')];if(paragraphs.length){const holder=document.createElement('div');paragraphs.forEach(x=>holder.append(x));d.append(holder);paginate(holder)}});
    paginate(list);const bar=list.nextElementSibling;screen('六學科跨領域實作',[s.querySelector('p:not(.eye)')],'subjects');screen('選擇教材',[list,bar]);
  }else if(document.querySelector('#bank')){
    const [lab,platform]=originals;
    const bars=lab.querySelectorAll('.toolbar');
    screen('題庫品質驗證實驗室',[lab.querySelector('p:not(.eye)'),lab.querySelector('#bank'),bars[0]],'lab');
    screen('檢查與獨立作答',[lab.querySelector('#result'),lab.querySelector('#solveArea')]);
    screen('記錄與比較修正',[bars[1],lab.querySelector('#diffResult')]);
    screen('教師核可',[lab.querySelector('label:has(#revision)'),lab.querySelector('#approve'),lab.querySelector('#reviewState'),lab.querySelector('p:last-child')]);
    const cards=[...platform.querySelectorAll('.card')];
    screen('Kahoot! 操作教室',[cards[0]],'platform');screen('Wayground 操作教室',[cards[1]]);
    screen('匯出平台題庫',[platform.querySelector('p:not(.eye)'),platform.querySelector('#toKahoot'),platform.querySelector('#toWayground'),platform.querySelector('#convertStatus')]);
    const dynamic=pages.find(p=>p.contains(lab.querySelector('#solveArea')))?.querySelector('#solveArea') || pages[1].querySelector('#solveArea');
    const result=pages[1].querySelector('#result');
    function watchList(root){new MutationObserver(()=>{if(root.nextElementSibling?.classList.contains('item-pager'))root.nextElementSibling.remove();if(root.children.length>1)paginate(root)}).observe(root,{childList:true})}
    watchList(dynamic);watchList(result);
    pages[0].querySelector('#validate').addEventListener('click',()=>{dynamic.replaceChildren();showScreen(1)});pages[0].querySelector('#solve').addEventListener('click',()=>{result.replaceChildren();showScreen(1)});
  }
  if(!pages.length)return;
  main.replaceChildren(...pages);
  const pager=document.createElement('nav');pager.className='screen-pager';pager.setAttribute('aria-label','畫面切換');
  const back=document.createElement('button'),forward=document.createElement('button'),count=document.createElement('span');back.textContent='← 上一畫面';forward.textContent='下一畫面 →';count.setAttribute('aria-live','polite');pager.append(back,count,forward);document.body.append(pager);
  let current=0;
  function showScreen(i){current=Math.max(0,Math.min(pages.length-1,i));pages.forEach((x,j)=>x.hidden=j!==current);back.disabled=current===0;forward.disabled=current===pages.length-1;count.textContent=`${current+1} / ${pages.length}`;window.scrollTo(0,0)}
  back.onclick=()=>showScreen(current-1);forward.onclick=()=>showScreen(current+1);
  function updatePromptNavigation(origin, standalone = false) {
    const returnPath = standalone ? 'slides.html' : '';
    for (const link of promptReturnLinks) {
      link.href = returnPath + '#slide-' + (origin ?? link.dataset.returnSlide);
    }
    const suffix = origin ? '-from-' + origin + (standalone ? '-standalone' : '') : '-list';
    for (const link of promptDirectoryLinks) link.href = '#prompt-' + link.dataset.promptPage + suffix;
    for (const link of directoryReturns) link.href = '#prompt-directory' + (origin ? suffix : '');
  }
  function navigate(id = decodeURIComponent(location.hash.slice(1))) {
    const slide = /^slide-P(0[1-9]|[12][0-9]|3[0-6])$/.exec(id);
    if (slide && destinations.slides) {
      show(Number(slide[1]) - 1);
      const screen = destinations.slides;
      showScreen(pages.indexOf(screen));
      screen.scrollTop = 0;
      return;
    }
    const prompt = /^prompt-(P[0-9]{2})(?:-(list|standalone)|-from-(P[0-9]{2})(-standalone)?)?$/.exec(id);
    if (prompt && selectPrompt?.('prompt-' + prompt[1])) {
      const origin = prompt[2] === 'list' ? undefined : (prompt[3] ?? prompt[1]);
      updatePromptNavigation(origin, prompt[2] === 'standalone' || Boolean(prompt[4]));
      promptDirectory.open = false;
      const screen = destinations.prompts;
      showScreen(pages.indexOf(screen));
      screen.scrollTop = 0;
      document.getElementById('prompt-' + prompt[1]).querySelector('h3').focus({preventScroll: true});
      return;
    }
    const directory = /^prompt-directory(?:-from-(P[0-9]{2})(-standalone)?)?$/.exec(id);
    if (promptDirectory && (directory || id === 'prompts')) {
      updatePromptNavigation(directory?.[1], Boolean(directory?.[2]));
      promptDirectory.open = true;
      const screen = destinations.prompts;
      showScreen(pages.indexOf(screen));
      screen.scrollTop = 0;
      if (directory) promptDirectory.querySelector('summary').focus({preventScroll: true});
      return;
    }
    if (destinations[id]) showScreen(pages.indexOf(destinations[id]));
  }
  window.addEventListener('hashchange', () => navigate());
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const href = link.getAttribute('href');
      if (href.startsWith('#') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        navigate(href.slice(1));
      }
    });
  });
  showScreen(0);
  navigate();
})();

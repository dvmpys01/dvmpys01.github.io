const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('#main-nav');
menu?.addEventListener('click',()=>{
  const open=menu.getAttribute('aria-expanded')!=='true';
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('is-open',open);
});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  menu?.setAttribute('aria-expanded','false');nav.classList.remove('is-open');
}));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');menu.focus();}});
document.querySelector('.print-profile')?.addEventListener('click',()=>window.print());
const tablist=document.querySelector('.research-tabs');
if(tablist){
  const tabs=[...tablist.querySelectorAll('[data-research-tab]')];
  const panels=[...document.querySelectorAll('[data-research-panel]')];
  tablist.setAttribute('role','tablist');
  const activate=(id,writeHash=false)=>{
    if(!tabs.some(t=>t.dataset.researchTab===id)) id=tabs[0].dataset.researchTab;
    tabs.forEach(t=>{const selected=t.dataset.researchTab===id;t.setAttribute('role','tab');t.setAttribute('aria-controls',`research-${t.dataset.researchTab}`);t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;});
    panels.forEach(p=>{p.setAttribute('role','tabpanel');p.hidden=p.dataset.researchPanel!==id;p.tabIndex=0;});
    if(writeHash) history.replaceState(null,'',`#research-${id}`);
  };
  tabs.forEach((t,i)=>{
    t.addEventListener('click',e=>{e.preventDefault();activate(t.dataset.researchTab,true);});
    t.addEventListener('keydown',e=>{let n;if(e.key===' '||e.key==='Enter')n=i;else if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();activate(tabs[n].dataset.researchTab,true);tabs[n].focus();});
  });
  const fromHash=()=>{
    const target=document.getElementById(location.hash.slice(1));
    const panel=target?.closest('[data-research-panel]');
    if(panel){
      activate(panel.dataset.researchPanel);
      const theme=target.closest('.publication-theme');
      if(theme)theme.open=true;
      const align=()=>requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
      if(document.fonts)document.fonts.ready.then(align);else align();
    }
  };
  activate(tabs[0].dataset.researchTab);
  fromHash();
  window.addEventListener('hashchange',fromHash);
  window.addEventListener('pageshow',fromHash);
}
const search=document.querySelector('#publication-search');
if(search){
  const topic=document.querySelector('#publication-topic'),order=document.querySelector('#publication-order');
  const initialSpecies=new URLSearchParams(location.search).get('species');
  const initialOption=[...topic.options].find(x=>x.value.toLowerCase()===initialSpecies);
  if(initialOption)topic.value=initialOption.value;
  const list=document.querySelector('#publication-results'),papers=[...list.children];
  const update=()=>{
    const query=search.value.trim().toLocaleLowerCase();let count=0;
    const sorted=[...papers].sort((a,b)=>{const ay=Number(a.dataset.year),by=Number(b.dataset.year);if(!ay)return by?1:0;if(!by)return -1;return order.value==='newest'?by-ay:ay-by;});
    for(const paper of sorted){const visible=(!query||paper.textContent.toLocaleLowerCase().includes(query))&&(topic.value==='all'||paper.dataset.categories.split('|').includes(topic.value));paper.hidden=!visible;list.append(paper);if(visible)count++;}
    document.querySelector('.results-count').textContent=`Showing ${count} of ${papers.length} publication records`;
    document.querySelector('.empty-results').hidden=count!==0;
  };
  search.addEventListener('input',update);topic.addEventListener('change',update);order.addEventListener('change',update);
  document.querySelector('.publication-tools').addEventListener('submit',e=>e.preventDefault());
  update();
}

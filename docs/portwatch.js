(()=>{
const q=s=>document.querySelector(s);
const lead=q('.lead');
const verdict=document.createElement('div');
verdict.className='verdict';
verdict.textContent='Mostly.';
lead.querySelector('h1').after(verdict);
lead.querySelector('p').textContent='All four target dashboards boot on PC, though none is feature complete yet. NXE remains the main focus.';
const hero=document.createElement('div');
hero.className='pw-hero';
lead.before(hero);
const pin=document.createElement('div');
pin.className='pw-pin';
const latest=window.NXE_TRACKER?.feeds?.['research/firmware-20261229-074540']?.[0];
const label=document.createElement('small');
label.textContent=latest?'Latest commit, '+new Date(latest.date).toLocaleDateString('en-GB'):'Latest activity';
const title=document.createElement('h3');
title.textContent=latest?latest.title:'No tracker data yet';
pin.append(label,title,q('#history'));
hero.append(lead,pin);
const value=card=>parseInt(card.querySelector('.era-progress span')?.textContent)||0;
const grid=q('.generation-grid');
grid.append(...[...grid.children].sort((a,b)=>value(b)-value(a)));
q('#generations h2').textContent='The race';
q('#generations .sectionhead p').textContent='Dashboards ranked by checkpoint coverage.';
q('#activity h2').textContent='What changed';
const order=['generations','activity','comparison','roadmap','contributors','hardware','method'];
q('footer').before(...order.map(id=>document.getElementById(id)));
const nav=q('.navlinks');
['generations','activity','blockers','comparison','roadmap','contributors','hardware'].forEach(id=>{
const link=nav.querySelector('a[href="#'+id+'"]');
if(link)nav.append(link);
});
nav.querySelector('a[href="#generations"]').textContent='Race';
const owner=[null,2,1,0,0,0,null,null];
const who=i=>owner[i]===null?null:people[owner[i]];
const board=document.createElement('div');
board.className='pw-board';
const chip=(p,extra)=>'<span class="pw-chip" style="--c:'+p[6]+'">'+icon(p)+'<b>'+p[0]+'</b>'+extra+'</span>';
const reached=6;
board.innerHTML='<div class="pw-lead"><span>Leader</span>'+chip(people[0],'')+'<em>'+reached+' of '+stages.length+' NXE milestones</em></div>'+
'<div class="pw-marks">'+[2,1,0].map(n=>'<button data-who="'+n+'" style="left:'+people[n][1]*12.5+'%">'+chip(people[n],'')+'</button>').join('')+'</div>'+
'<div class="pw-track">'+stages.map((name,i)=>'<button data-step="'+i+'" class="'+(i<reached?'on':'')+'" style="--c:'+(who(i)?.[6]||'#6b6a80')+'" aria-label="'+name+'"></button>').join('')+'</div>'+
'<div class="pw-labels">'+stages.map((name,i)=>'<div><b>'+name+'</b><small>'+(who(i)?.[0]||(i<reached?'Early work':'Open'))+'</small></div>').join('')+'</div>'+
'<div class="pw-detail" aria-live="polite"></div>'+
'<div class="pw-crew">'+[2,1,0,4,3].map(n=>'<button data-who="'+n+'">'+chip(people[n],'<small>'+['Took over: Guide, setup, media','Partial Guide overlay','Reached Welcome','Minor fixes','All 4 dashboards booting'][n]+'</small>')+'</button>').join('')+'</div>';
q('.overview .scorehead').after(board);
const detail=board.querySelector('.pw-detail');
const show=(title,text)=>{
detail.replaceChildren(Object.assign(document.createElement('b'),{textContent:title}),Object.assign(document.createElement('p'),{textContent:text}));
};
board.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>show(people[b.dataset.who][0],people[b.dataset.who][3]));
board.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{
const i=+b.dataset.step;
show(stages[i]+(who(i)?', '+who(i)[0]:''),meanings[i]);
});
show(people[0][0]+' took over',people[0][3]);
})();

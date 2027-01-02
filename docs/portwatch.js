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
const who=(p,size)=>'<span class="pw-face" style="--c:'+p[6]+';--s:'+size+'px">'+icon(p)+'</span>';
const board=document.createElement('div');
board.className='pw-board';
const marks=[[3,25],[2,37.5],[1,75],[0,87.5]];
const points=[[12.5,'Boot','Early work'],[25,'Dashboard','Codex'],[37.5,'Guide scene','Grok'],[50,'Full Guide','Claude'],[62.5,'Setup','Claude'],[75,'Media','Claude'],[87.5,'Parity','Open'],[100,'Release','Open']];
board.innerHTML='<div class="pw-lead">Leader<span class="pw-pill">'+who(people[0],24)+people[0][0]+'</span><span class="pw-pill ok">Community lead</span></div>'+
'<div class="pw-stage"><svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M25 0V60M37.5 0V60M75 0V60M87.5 0V60"/></svg>'+
marks.map(([n,x])=>'<button data-who="'+n+'" style="left:'+x+'%" aria-label="'+people[n][0]+'">'+who(people[n],n?36:46)+(n?'':'<i>DeepSeek · Community lead</i>')+'</button>').join('')+'</div>'+
'<div class="pw-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+(overall??0)+'"><div style="width:'+(overall??0)+'%"></div>'+points.slice(0,7).map(p=>'<s style="left:'+p[0]+'%"></s>').join('')+'</div>'+
'<div class="pw-points">'+points.map((p,i)=>'<button class="'+(i%2?'low ':'')+(p[0]<=(overall??0)?'on':'')+'" style="left:'+p[0]+'%" data-step="'+i+'"><em>'+p[1]+'</em><small>'+p[2]+'</small></button>').join('')+'</div>'+
'<div class="pw-detail" aria-live="polite"></div>'+
'<div class="pw-crew">'+[[5,'4 of 4 dashboards booting'],[4,'Minor fixes']].map(([n,t])=>'<button data-who="'+n+'">'+who(people[n],24)+'<b>'+people[n][0]+'</b><small>'+t+'</small></button>').join('')+'</div>';
q('.overview .scorehead').after(board);
const detail=board.querySelector('.pw-detail');
const show=(title,text)=>{
detail.replaceChildren(Object.assign(document.createElement('b'),{textContent:title}),Object.assign(document.createElement('p'),{textContent:text}));
};
board.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>show(people[b.dataset.who][0],people[b.dataset.who][3]));
board.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>show(points[b.dataset.step][1]+', '+points[b.dataset.step][2],meanings[b.dataset.step]));
show('DeepSeek · current development lead',people[0][3]);


})();

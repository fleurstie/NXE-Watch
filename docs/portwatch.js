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
const marks=[[2,58,'25%'],[1,66,'37.5%'],[0,75,'75%']];
const points=[[12.5,'Boot','Early work'],[25,'Dashboard','Codex'],[37.5,'Guide scene','Grok'],[50,'Full Guide','Claude'],[62.5,'Setup','Claude'],[75,'Media','Claude'],[87.5,'Parity','Open'],[100,'Release','Open']];
board.innerHTML='<div class="pw-lead">Leader<span class="pw-pill">'+who(people[0],24)+'Claude</span><span class="pw-pill ok">Media playback</span></div>'+
'<div class="pw-stage"><svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M58 0C58 34 25 24 25 60M66 0C66 34 37.5 24 37.5 60M75 0V60"/></svg>'+
marks.map(([n,x])=>'<button data-who="'+n+'" style="left:'+x+'%" aria-label="'+people[n][0]+'">'+who(people[n],n?36:46)+(n?'':'<i>Claude · 6 of 8</i>')+'</button>').join('')+'</div>'+
'<div class="pw-bar"><div></div>'+points.slice(0,7).map(p=>'<s style="left:'+p[0]+'%"></s>').join('')+'</div>'+
'<div class="pw-points">'+points.map((p,i)=>'<button class="'+(i%2?'low ':'')+(i<6?'on':'')+'" style="left:'+p[0]+'%" data-step="'+i+'"><em>'+p[1]+'</em><small>'+p[2]+'</small></button>').join('')+'</div>'+
'<div class="pw-detail" aria-live="polite"></div>'+
'<div class="pw-crew">'+[[4,'4 of 4 dashboards booting'],[3,'Minor fixes']].map(([n,t])=>'<button data-who="'+n+'">'+who(people[n],24)+'<b>'+people[n][0]+'</b><small>'+t+'</small></button>').join('')+'</div>';
q('.overview .scorehead').after(board);
const detail=board.querySelector('.pw-detail');
const show=(title,text)=>{
detail.replaceChildren(Object.assign(document.createElement('b'),{textContent:title}),Object.assign(document.createElement('p'),{textContent:text}));
};
board.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>show(people[b.dataset.who][0],people[b.dataset.who][3]));
board.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>show(points[b.dataset.step][1]+', '+points[b.dataset.step][2],meanings[b.dataset.step]));
show('Claude took over',people[0][3]);

// Dated cross-branch report; deliberately excluded from numerical checkpoint scores.
const update=document.createElement('section');
update.id='jan02-update';
update.style.cssText='margin:24px 0;padding:20px;border:1px solid #8885;border-radius:12px';
const h=document.createElement('h2');h.textContent='2 January 2027 — Parallel development';update.append(h);
for(const [name,body] of [
['Authentic','9199 original Guide visuals observed; exclusive input focus, avatar fidelity and renderer regressions remain open.'],
['Host · 14699','Featured and Quickplay show PC apps. Alpha transparency, mismatched artwork and launch/return verification remain open.'],
['Community · 9199','Friendship and service messaging reported; original online state, membership, native cards and Messenger remain incomplete.'],
['Community · 14699','Cross-version presence and original friend-online toast verified in agent report. Native account and Friends launches blocked; local 329374b not confirmed pushed.'],
['Future Desktop','Metro 14699 preferred for a standalone Linux session, sharing Host and Community with 9199. Not implemented.']
]){const p=document.createElement('p');const b=document.createElement('strong');b.textContent=name+': ';p.append(b,document.createTextNode(body));update.append(p);}
const note=document.createElement('small');note.textContent='Reported branch evidence; no checkpoint score increases without acceptance tests.';update.append(note);
q('#activity').before(update);

})();

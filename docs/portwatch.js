(()=>{
const q=s=>document.querySelector(s);
const lead=q('.lead');
const verdict=document.createElement('div');
verdict.className='verdict';
verdict.textContent='Mostly.';
lead.querySelector('h1').after(verdict);
lead.querySelector('p').textContent='All four target dashboards boot on PC, though none is feature complete yet. NXE remains the main focus.';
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
})();

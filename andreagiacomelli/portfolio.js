const links=[...document.querySelectorAll('.covers a')];
const galleries=[...document.querySelectorAll('.gallery')];
const d=document.querySelector('dialog'), full=d.querySelector('img'), count=d.querySelector('.counter');
let active='g0', photos=[], index=0, opener=null;
function select(id){
  if(!galleries.some(g=>g.id===id))return;
  active=id;
  galleries.forEach(g=>g.hidden=g.id!==id);
  links.forEach(a=>a.hash==='#'+id ? a.setAttribute('aria-current','true') : a.removeAttribute('aria-current'));
}
select(galleries.some(g=>'#'+g.id===location.hash)?location.hash.slice(1):active);
links.forEach(a=>a.addEventListener('click',()=>select(a.hash.slice(1))));
window.addEventListener('hashchange',()=>select(location.hash.slice(1)));
if(location.hash==='#'+active) document.getElementById(active).scrollIntoView();
function show(i){
  index=(i+photos.length)%photos.length; const img=photos[index].querySelector('img');
  full.src=img.currentSrc||img.src; full.alt=img.alt;
  count.textContent='Foto '+(index+1)+' di '+photos.length;
}
galleries.forEach(g=>g.querySelectorAll('.shots button').forEach(button=>button.addEventListener('click',()=>{
  photos=[...g.querySelectorAll('.shots button')]; opener=button; show(photos.indexOf(button)); d.showModal();
})));
d.querySelector('.close').addEventListener('click',()=>d.close());
d.querySelector('.prev').addEventListener('click',()=>show(index-1));
d.querySelector('.next').addEventListener('click',()=>show(index+1));
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1));}});
d.addEventListener('click',e=>{if(e.target===d)d.close()});
d.addEventListener('close',()=>{full.removeAttribute('src');if(opener)opener.focus({preventScroll:true});});

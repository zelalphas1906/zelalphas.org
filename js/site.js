{
  const btn=document.getElementById('menuBtn'),links=document.getElementById('links');
  btn.addEventListener('click',()=>{const o=links.classList.toggle('show');btn.setAttribute('aria-expanded',o)});
  links.addEventListener('click',e=>{if(e.target.tagName==='A'){links.classList.remove('show');btn.setAttribute('aria-expanded','false')}});
}

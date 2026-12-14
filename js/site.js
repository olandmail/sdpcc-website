{
 const nav=document.getElementById('nav'),mb=document.getElementById('menuBtn');
 if(nav&&mb)mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
 const news=document.getElementById('news');
 if(news&&news.dataset.live!=='yes')news.addEventListener('submit',e=>{e.preventDefault();document.getElementById('msg').textContent='Preview only: the sign-up form is not connected yet, so nothing was sent or saved.'});
 document.querySelectorAll('form.cform').forEach(f=>{if(f.dataset.live!=='yes')f.addEventListener('submit',e=>{e.preventDefault();const m=f.querySelector('.msg');if(m)m.textContent='Preview only: this form is not connected yet, so nothing was sent.'})});
}

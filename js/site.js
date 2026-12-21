{
 const nav=document.getElementById('nav'),mb=document.getElementById('menuBtn');
 if(nav&&mb)mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
 const TO='info@sdprostatecancer.org';
 const openMail=(subject,body)=>{window.location.href='mailto:'+TO+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.replace(/\r?\n/g,'\r\n'))};
 const done='Your email program should now open with this filled in. Press Send there to send it to us. If nothing opened, please email us at '+TO+'.';
 const news=document.getElementById('news');
 if(news)news.addEventListener('submit',e=>{e.preventDefault();const i=document.getElementById('email'),m=document.getElementById('msg'),v=(i.value||'').trim();
  if(!v||!i.checkValidity()){m.textContent='Please type your email address first.';i.focus();return}
  openMail('Please add me to the SDPCC email list','Please add '+v+' to the SDPCC email list.\n\nThank you.');m.textContent=done});
 document.querySelectorAll('form.cform').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
  if(f.botcheck&&f.botcheck.value)return;
  const g=n=>(f.elements[n]?f.elements[n].value:'').trim(),name=(g('first_name')+' '+g('last_name')).trim();
  openMail('Website message from '+name,g('message')+'\n\n---\nName: '+name+'\nEmail: '+g('email')+'\nI am: '+g('i_am'));
  const m=f.querySelector('.msg');if(m)m.textContent=done}));
}

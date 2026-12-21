{
 const nav=document.getElementById('nav'),mb=document.getElementById('menuBtn');
 if(nav&&mb)mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
 const TO='info@sdprostatecancer.org';
 const KEY='e59dd6ba-c029-4af5-90df-025e24595cb0';
 const send=async(data,m,btn,okText)=>{
  m.textContent='Sending…';if(btn)btn.disabled=true;
  try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.assign({access_key:KEY},data))});
   const j=await r.json();if(r.ok&&j.success){m.textContent=okText;return true}throw new Error(j.message||'failed')}
  catch(err){m.textContent='Sorry, that didn’t go through. Please try again, or email us at '+TO+'.';return false}
  finally{if(btn)btn.disabled=false}};
 const news=document.getElementById('news');
 if(news)news.addEventListener('submit',async e=>{e.preventDefault();const i=document.getElementById('email'),m=document.getElementById('msg'),v=(i.value||'').trim();
  if(!v||!i.checkValidity()){m.textContent='Please type your email address first.';i.focus();return}
  if(await send({subject:'New SDPCC email list sign-up',from_name:'SDPCC website',email:v,message:'Please add '+v+' to the SDPCC email list.'},m,news.querySelector('button'),'Thank you, you’re on the list.'))i.value=''});
 document.querySelectorAll('form.cform').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();
  if(f.botcheck&&f.botcheck.value)return;
  const g=n=>(f.elements[n]?f.elements[n].value:'').trim(),name=(g('first_name')+' '+g('last_name')).trim(),m=f.querySelector('.msg');
  if(await send({subject:'Website message from '+name,from_name:name,name:name,email:g('email'),i_am:g('i_am'),message:g('message')},m,f.querySelector('button'),'Thanks, we got your message. One of our volunteers will reply by email, usually within 3 days.'))f.reset()}));
}

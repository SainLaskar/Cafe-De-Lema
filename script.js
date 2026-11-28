const nav=document.getElementById('nav'), menuBtn=document.querySelector('.menu-btn');
menuBtn?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open)});
document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

const tabs=document.querySelectorAll('.tabs button'), dishes=document.querySelectorAll('.dish');
tabs.forEach(btn=>btn.addEventListener('click',()=>{tabs.forEach(b=>b.classList.remove('active'));btn.classList.add('active');const cat=btn.dataset.cat;dishes.forEach(d=>{d.style.display=cat==='all'||d.dataset.cat===cat?'grid':'none'})}));

const form=document.getElementById('bookingForm'), status=document.getElementById('formStatus'), toast=document.getElementById('toast');
form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);status.textContent=`Thanks, ${data.get('name')}. Your request for ${data.get('guests')} on ${data.get('date')} at ${data.get('time')} has been noted. We'll contact you at the number provided on this page.`;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3500);form.reset()});

document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const el=document.querySelector(a.getAttribute('href'));if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth'})}}));

document.querySelectorAll('.g').forEach(g=>{g.addEventListener('mousemove',e=>{const r=g.getBoundingClientRect();g.style.backgroundPosition=`${50+(e.clientX-r.left-r.width/2)/25}% ${50+(e.clientY-r.top-r.height/2)/25}%`});g.addEventListener('mouseleave',()=>g.style.backgroundPosition='center')});

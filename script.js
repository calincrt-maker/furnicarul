const bar=document.querySelector('.progress span');
addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.width=`${h?scrollY/h*100:0}%`});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const box=document.querySelector('.lightbox'),boxImg=box.querySelector('img');
document.querySelectorAll('.open-img,.gallery figure,.details figure').forEach(el=>el.addEventListener('click',()=>{const src=el.dataset.src||el.querySelector('img')?.src;if(!src)return;boxImg.src=src;box.hidden=false;document.body.style.overflow='hidden'}));
function closeBox(){box.hidden=true;boxImg.src='';document.body.style.overflow=''}
box.querySelector('button').addEventListener('click',closeBox);box.addEventListener('click',e=>{if(e.target===box)closeBox()});addEventListener('keydown',e=>{if(e.key==='Escape')closeBox()});
document.querySelector('.menu').addEventListener('click',e=>{const n=document.querySelector('.nav');n.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',n.classList.contains('open'))});

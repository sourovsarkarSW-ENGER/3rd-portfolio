window.addEventListener('load',()=>{
  const fill=document.getElementById('boot-fill');
  requestAnimationFrame(()=>{ fill.style.transition='width 1.3s cubic-bezier(.4,0,.2,1)'; fill.style.width='100%'; });
  setTimeout(()=>{ document.getElementById('boot').classList.add('hide'); }, 1700);
});

const dot=document.querySelector('.cdot'), ring=document.querySelector('.cring');
let mx=0,my=0,rx=0,ry=0;
window.addEventListener('mousemove',e=>{ mx=e.clientX; my=e.clientY; dot.style.left=mx+'px'; dot.style.top=my+'px'; });
function animRing(){ rx+=(mx-rx)*0.16; ry+=(my-ry)*0.16; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(animRing); }
animRing();
document.querySelectorAll('a,button,.skill-card,.project-card,.cell').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
  el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
});

document.querySelectorAll('.magnet').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{
    const r=btn.getBoundingClientRect();
    const x=e.clientX-r.left-r.width/2, y=e.clientY-r.top-r.height/2;
    btn.style.transform=`translate(${x*0.25}px, ${y*0.35}px)`;
  });
  btn.addEventListener('mouseleave',()=>{ btn.style.transform='translate(0,0)'; });
});

const roles=["Computer Engineer","Embedded Systems Enthusiast","Full-Stack Developer","Problem Solver"];
const typedEl=document.getElementById('typed-role');
let ri=0,ci=0,del=false;
function typeLoop(){
  const cur=roles[ri];
  if(!del){ typedEl.textContent=cur.slice(0,ci+1); ci++; if(ci===cur.length){ del=true; setTimeout(typeLoop,1400); return; } }
  else{ typedEl.textContent=cur.slice(0,ci-1); ci--; if(ci===0){ del=false; ri=(ri+1)%roles.length; } }
  setTimeout(typeLoop, del?40:80);
}
typeLoop();

const marquee=document.getElementById('marquee');
marquee.innerHTML += marquee.innerHTML;

const io=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in');
      if(entry.target.classList.contains('skill-card')){
        entry.target.querySelectorAll('.bar-fill').forEach(bar=>{ bar.style.width=bar.dataset.width+'%'; });
      }
      io.unobserve(entry.target);
    }
  });
},{threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

document.querySelectorAll('.project-card').forEach(card=>{
  card.addEventListener('mousemove', e=>{
    const rect=card.getBoundingClientRect();
    const x=e.clientX-rect.left, y=e.clientY-rect.top;
    const rotX=((y-rect.height/2)/rect.height)*-8;
    const rotY=((x-rect.width/2)/rect.width)*8;
    card.style.transform=`perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', ()=>{ card.style.transform='perspective(800px) rotateX(0) rotateY(0) translateY(0)'; });
});
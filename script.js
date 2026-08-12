// ===== NAVBAR =====
window.addEventListener('scroll',()=>{document.getElementById('proNav').classList.toggle('scrolled',window.scrollY>50)});

// Hamburger
document.getElementById('proHamburger').addEventListener('click',()=>{document.getElementById('proNavLinks').classList.toggle('active')});
document.querySelectorAll('.pro-nav-links a').forEach(l=>l.addEventListener('click',()=>{document.getElementById('proNavLinks').classList.remove('active')}));

// ===== GSAP =====
gsap.registerPlugin(ScrollTrigger);

// HERO SLIDER
const heroImgs=document.querySelectorAll('.pro-hero-img'),counterDigit=document.querySelector('.counter-digit');
let heroIdx=0;
function switchHero(i){heroImgs[heroIdx].classList.remove('active');heroIdx=i;heroImgs[heroIdx].classList.add('active');if(counterDigit)counterDigit.textContent=String(heroIdx+1).padStart(2,'0');document.querySelectorAll('.pro-hero-dot')?.forEach((d,j)=>d.classList.toggle('active',j===heroIdx))}
setInterval(()=>switchHero((heroIdx+1)%heroImgs.length),5000);

// GSAP HERO
gsap.from('.pro-hero-line',{opacity:0,scaleX:0,duration:1.2,delay:0.2,ease:'power3.out'});
gsap.from('.pro-hero-tag',{opacity:0,y:30,duration:1,delay:0.5});
gsap.from('.pro-hero-title',{opacity:0,y:50,duration:1.3,delay:0.7,ease:'power3.out'});
gsap.from('.pro-hero-text',{opacity:0,y:30,duration:1,delay:1});
gsap.from('.pro-hero-actions',{opacity:0,y:30,duration:1,delay:1.2});

// SCROLL ANIMATIONS
gsap.utils.toArray('.pro-section-head').forEach(el=>{gsap.from(el,{scrollTrigger:{trigger:el,start:'top 82%'},opacity:0,y:50,duration:0.9})});
gsap.utils.toArray('.pro-project-item,.pro-comm-card,.pro-team-card,.pro-blog-card').forEach((el,i)=>{gsap.from(el,{scrollTrigger:{trigger:el,start:'top 88%'},opacity:0,y:60,duration:0.8,delay:i%3*0.12})});

// ABOUT
gsap.from('.pro-about-img',{scrollTrigger:{trigger:'.pro-about-visual',start:'top 80%'},opacity:0,x:-60,duration:1});
gsap.from('.pro-about-heading',{scrollTrigger:{trigger:'.pro-about-heading',start:'top 85%'},opacity:0,y:30,duration:0.8,delay:0.15});

// ABOUT STAT CARDS
gsap.from('.pro-about-card',{scrollTrigger:{trigger:'.pro-about-visual',start:'top 80%'},opacity:0,scale:0.8,duration:0.7,stagger:0.15,delay:0.3});

// RESIDENTIAL SLIDER
const resTrack=document.querySelector('.pro-res-track'),resPrev=document.getElementById('resPrev'),resNext=document.getElementById('resNext');
let resPos=0;
if(resTrack&&resPrev&&resNext){const slideW=(resTrack.parentElement.clientWidth/2)+12;resNext.addEventListener('click',()=>{const max=resTrack.scrollWidth-resTrack.parentElement.clientWidth;resPos=Math.min(resPos+slideW||500,max);resTrack.style.transform=`translateX(-${resPos}px)`});resPrev.addEventListener('click',()=>{resPos=Math.max(resPos-(slideW||500),0);resTrack.style.transform=`translateX(-${resPos}px)`})}

// AWARDS GSAP
gsap.from('.pro-award',{scrollTrigger:{trigger:'.pro-awards-grid',start:'top 85%'},opacity:0,y:40,duration:0.7,stagger:0.08});

// CONTACT FORM
document.querySelector('.pro-contact-form')?.addEventListener('submit',function(e){e.preventDefault();const b=this.querySelector('button');b.textContent='✓ Message Sent!';b.style.background='#2ecc71';this.reset();setTimeout(()=>{b.textContent='Send Inquiry';b.style.background=''},3000)});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const t=document.querySelector(this.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth'})})});

/* The hanging tree. It turns about a point far above the screen, like the crane line it hung from, and what it passes is uncovered along its trunk. */
(()=>{const R=document.documentElement;if(!R.classList.contains('cine'))return;
addEventListener('DOMContentLoaded',()=>{if(!window.gsap||!window.ScrollTrigger){R.classList.remove('cine');return}
const box=document.querySelector('.sky'),tree=box.querySelector('.tree'),s2=box.querySelector('.s2'),s3=box.querySelector('.s3'),A=[217,0],B=[273,575];let W,H,k,L,px,top,a0,a1,rest,tall,seen=true,t0=performance.now(),q=0;
const size=()=>{W=box.clientWidth;H=box.clientHeight;tall=H>W||W<=900;top=tall?40:26;k=tall?Math.min(1,H*.47/588):Math.min(1,Math.max(.4,(box.querySelector('.s1 .act').getBoundingClientRect().top-box.getBoundingClientRect().top-top-28)/575));L=tall?H*1.15:W*1.45;px=W*.5;const reach=L+B[1]*k*.6;a1=Math.asin(Math.min(.6,(W*.5+(tall?250:330)*k)/reach));rest=Math.asin(W*(tall?.24:.335)/reach)};
/* angle over the scroll: wait, wind up, across, wait, back, settle */
const E=t=>t*t*(3-2*t),seg=(q,a,b)=>q<=a?0:q>=b?1:E((q-a)/(b-a)),angle=q=>{let a=rest;a+=(a1*.28)*seg(q,.05,.15)*(1);a+=(-a1-rest-a1*.28)*seg(q,.13,.42);a+=2*a1*seg(q,.53,.77);a-=(a1-rest)*seg(q,.8,.97);return a};
const place=()=>{const sway=Math.sin((performance.now()-t0)/1500)*.011,a=-(angle(q)+sway),c=Math.cos(a),s=Math.sin(a),X=(x,y)=>{const u=(x-A[0])*k,v=y*k+top+L;return[px+u*c-v*s,-L+u*s+v*c]};
const o=X(0,0);tree.style.transform=`matrix(${(c*k).toFixed(5)},${(s*k).toFixed(5)},${(-s*k).toFixed(5)},${(c*k).toFixed(5)},${o[0].toFixed(2)},${o[1].toFixed(2)})`;
const p=X(...A),r=X(...B),m=(r[0]-p[0])/(r[1]-p[1]),x0=(p[0]-m*p[1])/W*100,x1=(p[0]+m*(H-p[1]))/W*100;
if(q<.5){s2.style.clipPath=q<.1?'inset(0 0 0 100%)':`polygon(${x0.toFixed(2)}% 0,101% 0,101% 100%,${x1.toFixed(2)}% 100%)`;s3.style.clipPath='inset(0 100% 0 0)'}
else{s2.style.clipPath='none';s3.style.clipPath=q>.785?'none':q<.52?'inset(0 100% 0 0)':`polygon(-1% 0,${x0.toFixed(2)}% 0,${x1.toFixed(2)}% 100%,-1% 100%)`}};
let raf=0;const loop=()=>{raf=0;place();if(seen&&!document.hidden)raf=requestAnimationFrame(loop)},go=()=>{if(!raf)raf=requestAnimationFrame(loop)};
size();place();addEventListener('resize',()=>{size();go()});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)go()}).observe(box);document.addEventListener('visibilitychange',go);
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});const st={q:0};
gsap.to(st,{q:1,ease:'none',onUpdate:()=>{q=st.q},scrollTrigger:{trigger:'#lift',start:'top top',end:'bottom bottom',scrub:.5}});document.fonts.ready.then(()=>ScrollTrigger.refresh())})})();

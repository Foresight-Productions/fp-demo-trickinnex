/* menu, bottom bar, reach tool, form */
(()=>{const $=s=>document.querySelector(s);
if(location.hash.length>1){const g=()=>{const e=document.getElementById(location.hash.slice(1));if(e)e.scrollIntoView({behavior:'instant'})};let done=false;['wheel','touchstart','keydown'].forEach(k=>addEventListener(k,()=>done=true,{once:true,passive:true}));addEventListener('load',()=>{g();setTimeout(()=>done||g(),500)})}
const t=$('.nav-toggle'),l=$('.nav-links'),set=o=>{l.classList.toggle('open',o);t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Close the menu':'Open the menu');document.body.style.overflow=o?'hidden':''};
t.addEventListener('click',()=>set(!l.classList.contains('open')));l.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&l.classList.contains('open')){set(false);t.focus()}});matchMedia('(min-width:769px)').addEventListener('change',()=>set(false));
const form=$('#form'),bar=$('#bar'),kit=$('#kit');
if(form)form.addEventListener('submit',e=>{e.preventDefault();$('#note').textContent='This is a preview, so the form is not connected yet. Call (509) 945-4389.'});
if(!kit)return;const out=$('#out');
const f=()=>{const n=form.getBoundingClientRect(),r=out.getBoundingClientRect(),h=innerHeight;bar.classList.toggle('off',scrollY<h*.3||n.top<h*.85||(r.bottom>h*.6&&r.top<h*.96))};addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
const tall=$('#tall'),far=$('#far'),pole=$('#pole'),job=$('#job'),X=46,Y=290,HOUSE=16;let last='',timer=0;
const on=k=>[...kit.querySelectorAll(`[data-k=${k}] [aria-pressed=true]`)].map(b=>b.textContent),low=s=>s[0].toLowerCase()+s.slice(1),list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
const swing=()=>{const h=+tall.value,d=+far.value,hits=d<h;let a=90;if(hits){a=d*d+HOUSE*HOUSE<h*h?90-Math.atan2(HOUSE,Math.max(d,.1))*180/Math.PI:90-Math.acos(Math.min(1,d/h))*180/Math.PI}pole.style.transform=`rotate(${a}deg)`};
const draw=()=>{const h=+tall.value,d=+far.value,S=Math.min(262/h,560/Math.max(h,d+8)),hits=d<h,near=on('near'),how=on('how'),wires=near.includes('Power lines'),storm=how.includes('Leaning more since the last storm');
$('#to').textContent=h+' feet';$('#fo').textContent=d?d+' feet':'touching it';pole.style.transformOrigin=`${X}px ${Y}px`;$('#pl').setAttribute('d',`M${X} ${Y-4}V${Y-h*S}`);$('#arc').setAttribute('d',`M${X} ${Y-h*S}A${h*S} ${h*S} 0 0 1 ${X+h*S} ${Y}`);
const hx=X+Math.max(d*S,12)+4;$('#hs').setAttribute('d',`M${hx} ${Y}V${Y-HOUSE*S}`);$('#hs').style.stroke=hits?'var(--lime)':'';$('#ht').setAttribute('x',Math.min(606,Math.max(hx,X+62)));
pole.style.transitionDuration='0s';pole.style.transform='rotate(0deg)';clearTimeout(timer);timer=setTimeout(()=>{pole.style.transitionDuration='';swing()},260);
const now=storm&&(hits||wires);let head,say;
if(wires){head='Power lines first.';say='Stay well back. If the tree is touching a line, call your power company before you call us. Then call, and we will come and look.'}
else if(now){head='Do not wait on a form for this one.';say='A tree that moved in the last storm and can reach the house is worth a call today.'}
else if(hits){head=d?`At ${h} feet, it reaches the house.`:'It is already at the house.';say='Close work like this usually means sectional removal: taking the tree down in pieces instead of laying it over.'}
else{head=d===h?`It would come down right at the wall.`:`It would fall ${d-h} feet short of the house.`;say=near.length?'The house is clear, but something else is close. We plan the direction before the first cut.':'With clear, open room, directional falling often works well: the whole tree goes to one chosen spot.'}
out.dataset.now=now||wires?1:0;out.querySelector('b').textContent=head;out.querySelector('p').textContent=say;
const a=$('#first'),b=$('#second'),call=now||wires;a.href=call?'tel:+15099454389':'#form';a.textContent=call?'Call (509) 945-4389':'Put this in my request';b.href=call?'#form':'tel:+15099454389';b.textContent=call?'Put this in my request':'Call (509) 945-4389';
const w=`About ${h} feet tall, ${d?d+' feet from the house':'right at the house'}${hits&&d?', so it could reach it':''}.${near.length?` Also close: ${list(near.map(low))}.`:''}${how.length?` It is: ${list(how.map(low))}.`:''}`;
if(draw.touched){if(!job.value||job.value===last)job.value=w;else if(last&&job.value.startsWith(last))job.value=w+job.value.slice(last.length);else return;last=w}};
[tall,far].forEach(i=>i.addEventListener('input',()=>{draw.touched=1;draw()}));kit.addEventListener('click',e=>{const b=e.target.closest('.pk button');if(b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');draw.touched=1;draw()}});
kit.addEventListener('click',e=>{if(e.target.closest('#first,#second')&&!draw.touched){draw.touched=1;draw()}});
const want=new URLSearchParams(location.search).get('tree');if(want==='storm'){kit.querySelectorAll('[data-k=how] button')[1].setAttribute('aria-pressed',true);draw.touched=1}
draw();new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){draw();o.disconnect()}},{threshold:.5}).observe(kit.querySelector('.plot'))})();

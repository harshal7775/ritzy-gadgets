(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));

  const menu=$(".menu"), nav=$("#sections");
  function toggleMenu(open) {
    menu.setAttribute("aria-expanded",String(open));
    menu.textContent=open?"Close":"Menu";
    nav.classList.toggle("open",open);
  }
  menu.addEventListener("click",()=>toggleMenu(!nav.classList.contains("open")));
  document.addEventListener("click",e=>{if(!menu.contains(e.target))toggleMenu(false)});
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&nav.classList.contains("open")){toggleMenu(false);menu.focus()}
  });
  const links=all("#sections a");
  const sections=all("main>section");
  function markPosition() {
    const at=sections.filter(el=>!el.hidden && el.getBoundingClientRect().top<window.innerHeight*.35).pop();
    for(const link of links) {
      if(at && link.hash==="#"+(at.id==="features"?"app":at.id))link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    }
  }
  let navFrame=0;
  function schedulePosition(){
    if (navFrame) return;
    navFrame=requestAnimationFrame(()=>{navFrame=0;markPosition()});
  }
  window.addEventListener("scroll",schedulePosition,{passive:true});
  window.addEventListener("resize",schedulePosition);
  schedulePosition();

  // Public web app features, illustrated independently of ring pairing.
  const concept=[
    ["meal","Meal photos","Photograph your thali for an AI estimate of the nutrients in your meal."],
    ["talk","Voice & chat","“Aaj lunch mein dal aur chawal.” Log meals by voice or text in English, Hindi or Hinglish."],
    ["import","Data import","Import an Apple Health export or a CSV file into ÖRZA. You can also use Health Connect with an automation app on Android."]
  ];
  const topics=all(".choices button");
  topics.forEach((btn,i)=>btn.addEventListener("click",()=>{
    topics.forEach(item=>item.setAttribute("aria-pressed",String(item===btn)));
    const [icon,title,description]=concept[i];
    $(".demo").dataset.topic=i;
    $(".orb use").setAttribute("href","#"+icon);
    $(".phone h3").textContent=title;
    $(".phone p").textContent=description;
    const phone=$(".phone");
    if (window.matchMedia?.("(max-width:800px)").matches && phone.getBoundingClientRect().bottom>window.innerHeight) {
      phone.scrollIntoView({block:"nearest"});
    }
  }));

  // Keep contact details in this tab. Only an explicit mail or copy action exports a draft.
  const form=$("#updates"), draft=$("#draft"), feedback=$("#feedback");
  form.addEventListener("submit",e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    const name=$("#person").value.trim(), email=$("#address").value.trim();
    const message=["Hello Ritzy Gadgets,","","Please email me when pre-orders open for the ÖRZA Ring.",
      "My email address for this launch update is "+email+".","",name || "Thank you"].join("\n");
    $("#draft pre").textContent=message;
    $("#send").href="mailto:connect@ritzygadgets.com?subject="+encodeURIComponent("ÖRZA Ring pre-order interest")+"&body="+encodeURIComponent(message);
    feedback.textContent="";
    form.hidden=true;
    draft.hidden=false;
    $("#draft h3").focus({preventScroll:true});
    draft.scrollIntoView?.({block:"start"});
  });
  $("#edit").addEventListener("click",()=>{
    draft.hidden=true;
    $("#send").removeAttribute("href");
    $("#draft pre").textContent="";
    form.hidden=false;
    $("#person").focus({preventScroll:true});
    form.scrollIntoView?.({block:"start"});
  });
  $("#copy").addEventListener("click",async()=>{
    try {
      await navigator.clipboard.writeText($("#draft pre").textContent);
      feedback.textContent="Copied. Paste the request into an email to connect@ritzygadgets.com and send it.";
    } catch {
      feedback.textContent="Select the text above to copy it, or open your email app.";
    }
  });
})();
(() => {
 const $=q=>document.querySelector(q), all=q=>Array.from(document.querySelectorAll(q));
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const lead=$('#overview'), product=$('#ring'), panel=$('.exhibit'), clips=all('.view'), buttons=all('[data-ch]'), videos=all('video'), motion=all('.motion');
 let chosen=0,hold=reduce.matches,seen=-1,raf=0,gesture=null,active=null;
 function play(force=false) {
   const y=panel.getBoundingClientRect(),nav=$('.nav').offsetHeight;
   const visible=Math.min(y.bottom,innerHeight)-Math.max(y.top,nav);
   const target=document.hidden||hold?null:visible>innerHeight*.35?videos[chosen+1]:lead.getBoundingClientRect().bottom>nav+30?videos[0]:null;
   if(target===active&&!force)return;
   active=target;
   videos.forEach(v=>{if(v!==target)v.pause()});
   for(const el of motion){el.textContent=hold?'Play motion':'Pause motion';el.classList.toggle('stopped',hold)}
   if(!target)return;
   target.muted=true;
   target.play().catch(()=>{if(active===target&&target.paused){hold=true;play(true)}});
 }
 function select(n){
   if(chosen!==n){
     chosen=n;clips.forEach((el,i)=>{el.classList.toggle('selected',n===i);el.setAttribute('aria-hidden',String(n!==i));buttons[i].setAttribute('aria-pressed',String(i===n))})
   }
   play();
 }
 function update(){
   raf=0;
   const distance=product.offsetHeight-panel.offsetHeight;
   const t=distance>0?Math.max(0,Math.min(1,($('.nav').offsetHeight-product.getBoundingClientRect().top)/distance)):0;
   const n=t<.33?0:t<.67?1:2;
   if(!reduce.matches&&n!==seen){seen=n;select(n)}
   play();
 }
 function queue(){if(!raf)raf=requestAnimationFrame(update)}
 for(const event of ['scroll','resize','pageshow','load'])window.addEventListener(event,queue,{passive:true})
 document.addEventListener('visibilitychange',()=>play(true));
 reduce.addEventListener?.('change',()=>{hold=reduce.matches;play(true);queue()})
 motion.forEach(b=>b.onclick=()=>{hold=!hold;play(true)});
 buttons.forEach((b,i)=>b.onclick=()=>select(i));
 panel.addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.button!==0)return;gesture=[e.clientX,e.clientY];panel.setPointerCapture(e.pointerId)});
 panel.addEventListener('pointercancel',()=>gesture=null);
 panel.addEventListener('pointerup',e=>{if(!gesture)return;const dx=e.clientX-gesture[0],dy=e.clientY-gesture[1];gesture=null;if(Math.abs(dx)>44&&Math.abs(dx)>1.5*Math.abs(dy))select((chosen+(dx>0?2:1))%3)});
 panel.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select((chosen+(e.key==='ArrowRight'?1:2))%3);buttons[chosen].focus({preventScroll:true})}});
 function demo(){
   const topic=Number($('.demo').dataset.topic);
   $('.sample').textContent=['Photo  /  Lunch','“Dal aur chawal for lunch.”','Apple Health  ·  CSV'][topic];
   if(!reduce.matches&&window.gsap)gsap.fromTo('.sample,.orb',{y:10,opacity:.3},{y:0,opacity:1,duration:.45,overwrite:true})
 }
 all('.choices button').forEach(b=>b.addEventListener('click',demo));
 $('.choices button[data-topic="1"]').setAttribute('aria-pressed','true');
 $('.choices button[data-topic="0"]').setAttribute('aria-pressed','false');
 $('.demo').dataset.topic='1';$('.orb use').setAttribute('href','#talk');
 $('.phone h3').textContent='Voice & chat';$('.phone p').textContent='Log meals in English, Hindi or Hinglish by voice or text.';
 demo();
 if(window.gsap&&!reduce.matches)gsap.from('.lead-text > *',{y:10,duration:.65,stagger:.09,ease:'power3.out',clearProps:'opacity,transform'});
 update();play(true)
})();

(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));

  // Draw the fine light trails as vectors at every viewport size.
  const trails = $(".waves g");
  for (let i=0; i<49; i++) {
    const t=i/48;
    const path=document.createElementNS("http://www.w3.org/2000/svg","path");
    path.setAttribute("d",`M -5 ${195+125*t} C 350 ${410-150*t}, 500 ${255+200*t}, 810 ${247+17*t} S 1115 ${340-340*t}, 1450 ${65+135*t}`);
    path.setAttribute("stroke-width",i===25 ? 1.4 : .75);
    path.setAttribute("opacity",.08+.36*Math.sin(t*Math.PI)**4);
    trails.append(path);
  }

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
      if(at && link.hash==="#"+(at.id==="daylight"?"ring":at.id))link.setAttribute("aria-current","location");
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

  const gallery=$(".gallery"), images=all(".glass img");
  const labels=["Studio concept","Graphite finish","Interior detail"];
  let index=0, startX, startY;
  function move(step) {
    index=(index+step+images.length)%images.length;
    $(".hero").dataset.view=index;
    images.forEach((image,i)=>image.hidden=i!==index);
    $("figcaption b").textContent=String(index+1).padStart(2,"0");
    $(".view-name").textContent=labels[index];
  }
  all("[data-step]").forEach(btn=>btn.addEventListener("click",()=>move(Number(btn.dataset.step))));
  gallery.addEventListener("keydown",e=>{
    if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();move(e.key==="ArrowLeft"?-1:1)}
  });
  gallery.addEventListener("touchstart",e=>{
    startX=e.touches[0].clientX;
    startY=e.touches[0].clientY;
  },{passive:true});
  gallery.addEventListener("touchend",e=>{
    const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?1:-1);
  },{passive:true});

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

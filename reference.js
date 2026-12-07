const features=[
  {kicker:"01 / RITZY TIMEPIECES",title:"Unleash style<br>and <em>smarts.</em>",description:"Where elegance meets innovation. Explore the ultimate smartwatch experience.",action:"Explore smartwatches",url:"https://ritzygadgets.com/smart-watch/",fact:"Timepieces with character."},
  {kicker:"02 / WELLNESS TECH",title:"A moment<br>to <em>reset.</em>",description:"Discover the Electric Eye Massager from the original Ritzy Gadgets collection.",action:"View Eye Massager",url:"https://ritzygadgets.com/product/electric-eye-massager/",fact:"Care for your everyday."},
  {kicker:"03 / RITZY WELLNESS",title:"Wellness,<br><em>reimagined.</em>",description:"Explore more wellness technology in the Ritzy Gadgets collection.",action:"Explore Wellness Tech",url:"https://ritzygadgets.com/wellness-tech/",fact:"Thoughtful technology for you."}
];
const section=document.querySelector(".orbit-scroll"),stage=document.querySelector(".orbit-stage"),items=[...document.querySelectorAll(".orbit-item")],buttons=[...document.querySelectorAll(".index-item")];
const kicker=document.getElementById("hero-kicker"),title=document.getElementById("hero-title"),description=document.getElementById("hero-description"),action=document.getElementById("hero-action"),fact=document.getElementById("fact-copy"),count=document.getElementById("current-slide"),progress=document.getElementById("scroll-progress");
let frame=0,lastIndex=-1;
function render(){
  frame=0;
  const range=Math.max(1,section.offsetHeight-window.innerHeight);
  const p=Math.max(0,Math.min(2,(window.scrollY-section.offsetTop)/range*2));
  const radius=stage.clientWidth*(window.innerWidth<800?.20:.23);
  const depth=stage.clientHeight*(window.innerWidth<800?.07:.11);
  items.forEach((item,i)=>{
    const angle=(i-p)*Math.PI*2/3;
    const front=(Math.cos(angle)+1)/2;
    const x=Math.sin(angle)*radius;
    const y=Math.cos(angle)*depth;
    const scale=.52+front*.48;
    const tilt=Math.sin(angle)*-14;
    item.style.transform=`translate(calc(-50% + ${x.toFixed(1)}px),calc(-50% + ${y.toFixed(1)}px)) scale(${scale.toFixed(3)}) rotate(${tilt.toFixed(1)}deg)`;
    item.style.opacity=(.39+front*.61).toFixed(2);
    item.style.zIndex=String(Math.round(front*10)+2);
  });
  const active=Math.max(0,Math.min(2,Math.round(p)));
  if(active!==lastIndex){
    const item=features[active];
    kicker.textContent=item.kicker;title.innerHTML=item.title;description.textContent=item.description;action.firstChild.textContent=item.action+" ";action.href=item.url;fact.textContent=item.fact;count.textContent=String(active+1).padStart(2,"0");
    buttons.forEach((button,i)=>{button.classList.toggle("is-active",i===active);button.setAttribute("aria-current",i===active?"true":"false")});
    lastIndex=active;
  }
  progress.style.width=(p/2*100).toFixed(1)+"%";
}
function schedule(){if(!frame)frame=requestAnimationFrame(render)}
window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);render();
buttons.forEach(button=>button.addEventListener("click",()=>{const n=Number(button.dataset.jump);window.scrollTo({top:section.offsetTop+(section.offsetHeight-window.innerHeight)*n/2,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}));
const menuButton=document.querySelector(".menu-button"),mobileNav=document.querySelector(".mobile-nav");
menuButton.addEventListener("click",()=>{const open=menuButton.getAttribute("aria-expanded")==="true";menuButton.setAttribute("aria-expanded",String(!open));mobileNav.hidden=open});
mobileNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{mobileNav.hidden=true;menuButton.setAttribute("aria-expanded","false")}));
const dialog=document.getElementById("request-dialog"),requestOpen=document.getElementById("request-open"),requestForm=document.getElementById("request-form"),requestResult=document.querySelector(".request-result"),summary=document.getElementById("request-summary"),copyButton=document.getElementById("copy-request");
requestOpen.addEventListener("click",()=>{requestForm.hidden=false;requestResult.hidden=true;dialog.showModal()});
document.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
requestForm.addEventListener("submit",e=>{e.preventDefault();const category=document.getElementById("request-category").value,details=document.getElementById("request-details").value.trim();if(!category||!details)return;summary.textContent=`Ritzy Gadgets personalized order inquiry\nCategory: ${category}\nDetails: ${details}`;requestForm.hidden=true;requestResult.hidden=false});
copyButton.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(summary.textContent);copyButton.textContent="Copied";setTimeout(()=>copyButton.textContent="Copy summary",1800)}catch{copyButton.textContent="Select and copy the summary"}});

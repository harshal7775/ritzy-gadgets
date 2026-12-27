// A rotational solid, drawn from its radial profile. The section is sampled
// along each camera column so even offline previews work without WebGL.
(() => {
  const section=document.querySelector(".turn"), viewer=section.querySelector(".turn-view");
  const fallback=()=>{
    document.querySelectorAll('a[href="#ring"]').forEach(a=>a.href="#daylight");
    document.querySelector(".explore").firstChild.textContent="Explore ";
  };
  if(!window.matchMedia || !window.CanvasRenderingContext2D)return fallback();
  const canvas=viewer.querySelector("canvas"), ctx=canvas.getContext("2d");
  if(!ctx)return fallback();
  section.hidden=false;
  const control=section.querySelector("input"), output=section.querySelector("output");
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const {sin,cos,sqrt,max,min,abs,PI}=Math;
  const clamp=x=>min(1,max(0,x));
  const profile=[];
  // Height, outer radius, surface type. Machined shoulders and inner liner.
  for(let j=-1;j<=1;j+=2){
    for(let k=0;k<=10;k++)profile.push([j*.243*k/10,1-.010*(k/10)**2,0]);
    for(const [h,r,m] of [[.254,.988,0],[.265,.983,1],[.276,.973,1],[.279,.966,1],[.279,.951,2],[.275,.949,3],[.276,.944,3],[.279,.941,1],[.279,.878,2],[.276,.865,1],[.271,.858,1],[.268,.848,3],[.261,.842,3],[.246,.837,4],[.224,.834,4],[.19,.833,4],[.15,.825,4],[.13,.82,4],[0,.82,4]])profile.push([j*h,r,m]);
  }
  const segments=[];
  for(let i=1;i<profile.length;i++){
    if(i===profile.length/2)continue;
    const [a,r]=profile[i-1],[b,s,m]=profile[i],f=(a+b)<0?-1:1;
    const norm=Math.hypot(s-r,b-a);
    segments.push([a,r,b,s,m,(b-a)*f/norm,(r-s)*f/norm]);
  }
  let w,pixels,zbuf,grain,lastRendered;
  function resize(){
    const n=2*Math.round(min(900,canvas.clientWidth*min(2,devicePixelRatio*1.32))/2);
    if(n===w||n<10)return;
    lastRendered=undefined;
    canvas.width=canvas.height=w=n;
    pixels=ctx.createImageData(w,w);
    zbuf=new Float32Array(w*w);
    grain=new Float32Array(w*3);
    for(let k=0;k<grain.length;k++)grain[k]=(Math.sin(k*47.58)+Math.cos(k*13.47))*3;
  }
  function light(v,c,b){let d=(v-c)/b;return 1/(1+d*d)}
  function paint(t){
    if(!w || t===lastRendered)return;
    lastRendered=t;
    const data=pixels.data;
    data.fill(0);zbuf.fill(-3);
    const pitch=.68+t*PI*2;
    const S=sin(pitch),C=cos(pitch),spin=t*PI*2;
    const radius=w*.445;
    const roll=-.46+.48*sin(spin);
    canvas.style.transform="rotate("+roll+"rad)";
    const stripe=-.41+.32*sin(spin*2-pitch);
    for(let ix=Math.ceil(w/2-radius);ix<=w/2+radius;ix++){
      const x=(ix-w/2)/radius, xx=x*x;
      for(const [a,r,b,s,kind,nr,ny] of segments){
        if(xx>=max(r*r,s*s))continue;
        for(let side=-1;side<=1;side+=2){
          let az=side*sqrt(max(0,r*r-xx)),bz=side*sqrt(max(0,s*s-xx));
          let ay=(a*C-az*S)*radius+w*.5,by=(b*C-bz*S)*radius+w*.5;
          const z1=a*S+az*C,z2=b*S+bz*C;
          const u=x/((r+s)*.5),v=(az+bz)/(r+s), nz=ny*S+nr*v*C;
          if(nz<-.015)continue;
          const y0=Math.ceil(min(ay,by)),y1=Math.ceil(max(ay,by));
          const l=nr*u, vertical=ny*C-nr*v*S;
          let shine=light(l+.3*vertical,stripe,.19)*146+light(l,.78,.096)*101+light(l,-.88,.055)*110;
          let cool=light(l-.12*vertical,.47+.12*sin(spin),.115)*98;
          let base=26+28*nz+shine;
          if(kind===1){base=33+165*light(l+.65*vertical,-.05,.45)+58*cos(l*9);cool+=44;}
          if(kind===2){base=50+120*light(u,-.34,.34)+70*light(u,.68,.23)+14*v;cool*=.4}
          if(kind===3){base=10+shine*.18;cool*=.1}
          if(kind===4){base=10+shine*.39+22*light(l,.65,.17);cool*=.38}
          const phi=kind===4?Math.atan2(v,u):0;
          const loc=kind===4?Math.atan2(sin(phi+PI/2+spin),cos(phi+PI/2+spin)):0;
          const panel=abs(abs(loc)-.49);
          const chip=panel<.4&&kind===4;
          for(let iy=y0;iy<y1;iy++){
            const k=iy*w+ix,ratio=(iy-ay)/(by-ay),z=z1+(z2-z1)*ratio;
            if(z<=zbuf[k])continue;
            zbuf[k]=z;
            let level=base,blue=cool;
            const h=a+(b-a)*ratio;
            let gold=0;
            if(kind===0)level+=grain[Math.floor((1+h)*w*2)]*.65 - 16*(h+.12)+8*cos(10*h);
            if(kind===4){
              level*=.62+.38*abs(h)*4;
              if(chip){
                const edge=Math.hypot(max(0,panel-.237),max(0,abs(h)-.067))-.085;
                if(edge<0){level=10+shine*.09;blue*=.25}
                if(abs(edge)<.009)level+=60;
                const pos=.49-abs(loc), localX=abs(pos)>.091?abs(pos)-.182:pos;
                const round=pos>.091;
                const d=round?Math.hypot(localX,h):Math.hypot(max(0,abs(localX)-.039),max(0,abs(h)-.036))+.039;
                if(d<.072){level=5;blue=0}
                if(d<.058){level=pos<-.091?43:round?194:224;gold=pos<-.091?0:round?1:.4;level+=h*200}
                if(abs(d-.064)<.005)level=114;
              }
            }
            const i=k*4;
            data[i]=level*.94+gold*36+blue*.09;
            data[i+1]=level+blue*.71;
            data[i+2]=level*1.055+blue-gold*78;
            data[i+3]=255;
          }
        }
      }
    }
    ctx.putImageData(pixels,0,0);
  }
  let current=0,target=0,lastScroll=0,offset=0,frame=0,drag=null,visible=false;
  function tick(){
    frame=0;
    if(!visible)return;
    current+=reduce.matches?target-current:(target-current)*.19;
    if(abs(current-target)<.00045)current=target;
    paint(current);
    const fraction=current-Math.floor(current),deg=fraction===0&&current>0?360:Math.round(fraction*360);
    output.textContent=String(deg).padStart(3,"0")+"°";
    if(document.activeElement!==control || current===target)control.value=deg;
    control.setAttribute("aria-valuetext",control.value+" degrees");
    viewer.style.setProperty("--angle",deg+"deg");
    if(current!==target)request();
  }
  function request(){if(!frame)frame=requestAnimationFrame(tick)}
  function scroll(){
    const box=section.getBoundingClientRect(),height=viewer.offsetHeight;
    visible=box.bottom>0&&box.top<innerHeight;
    if(!visible)return;
    const range=box.height-height;
    lastScroll=range>1&&!reduce.matches?clamp(((parseFloat(getComputedStyle(viewer).top)||0)-box.top)/range):0;
    target=lastScroll+offset;
    request();
  }
  function adjust(v){offset=v-lastScroll;target=v;request()}
  control.addEventListener("input",()=>adjust(Number(control.value)/360));
  canvas.addEventListener("pointerdown",e=>{
    if(e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,start:target};
  });
  canvas.addEventListener("pointermove",e=>{
    if(drag)adjust(drag.start+(e.clientX-drag.x)/canvas.clientWidth);
  });
  canvas.addEventListener("lostpointercapture",()=>drag=null);
  section.querySelectorAll("[data-turn]").forEach(b=>b.addEventListener("click",()=>adjust(target+Number(b.dataset.turn)/8)));
  window.addEventListener("scroll",scroll,{passive:true});
  window.addEventListener("resize",()=>{resize();scroll()});
  reduce.addEventListener?.("change",scroll);
  resize();scroll();
})();

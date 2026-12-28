(() => {
  const get=id=>document.getElementById(id);
  const bag=window.RitzyBag;
  const products=new Map(window.RITZY_PRODUCTS.map(p=>{
    const title=window.RitzyCollections?.items[p.id]?.[5];
    return [p.id,title?{...p,name:title}:p];
  }));
  const lines=()=>bag.entries().filter(row=>products.has(row.id));
  const money=n=>"₹"+n.toLocaleString("en-IN");
  function node(tag,text,cls) {
    const el=document.createElement(tag);
    el.textContent=text||"";
    if(cls)el.className=cls;
    return el;
  }
  function button(label,action,cls) {
    const b=node("button",label,cls);
    b.type="button"; b.addEventListener("click",action);return b;
  }
  function drawBag() {
    const entries=lines();
    get("bag-content").hidden=!entries.length;
    get("bag-empty").hidden=!!entries.length;
    const rows=entries.map(({id,quantity})=>{
      const p=products.get(id),row=node("article","","bag-row");
      const link=node("a",p.name);link.href="product.html?id="+id;
      const heading=node("h3");heading.append(link);
      const controls=node("div","","bag-quantity");
      const less=button("−",()=>bag.set(id,quantity-1));
      less.disabled=quantity===1;less.setAttribute("aria-label","Decrease "+p.name+" quantity");
      const more=button("+",()=>bag.set(id,quantity+1));
      more.disabled=quantity>=99;more.setAttribute("aria-label","Increase "+p.name+" quantity");
      controls.append(less,node("output",String(quantity)),more);
      row.append(heading,node("span",p.price==null?"Price pending":money(p.price*quantity),"bag-line-price"),controls,button("Remove",()=>bag.remove(id),"order-text-btn"));
      return row;
    });
    get("bag-lines").replaceChildren(...rows);
    get("item-count").textContent=bag.count();
    get("subtotal").textContent=entries.some(r=>products.get(r.id).price==null)?"To be confirmed":money(entries.reduce((n,r)=>n+products.get(r.id).price*r.quantity,0));
  }
  if(get("bag-lines")) {bag.subscribe(drawBag);drawBag();return;}
  const params=new URLSearchParams(location.search);
  const mode=params.get("type"),isBag=mode==="bag";
  const title=isBag?"Order enquiry":mode==="prebook"?"Launch update request":mode==="quote"?"Availability request":"Personalized order";
  get("enquiry-title").textContent=get("crumb-title").textContent=title;
  get("single-product").hidden=isBag;
  get("enquiry-product").required=!isBag;
  get("enquiry-product").value=params.get("product")||"";
  for(const p of products.values()) {const o=node("option");o.value=p.name;get("product-names").append(o);}
  function selection() {
    return isBag?lines().map(r=>r.quantity+" × "+products.get(r.id).name).join("\n"):get("enquiry-quantity").value+" × "+get("enquiry-product").value.trim();
  }
  const paint=()=>get("enquiry-selection").textContent=isBag&&!lines().length?"Your bag is empty.":selection();
  get("enquiry-form").addEventListener("input",paint);paint();
  if(isBag&&!lines().length){get("enquiry-form").hidden=true;const a=node("a","Browse products");a.href="shop.html";get("enquiry-selection").append(" ",a);}
  let message="",reference="",token="",number="",server=false;
  function share() {
    const draft=message+(reference?"\nReference: "+reference:"");
    get("review-text").textContent=draft;
    get("email-enquiry").href="mailto:connect@ritzygadgets.com?subject="+encodeURIComponent(title)+"&body="+encodeURIComponent(draft);
    get("whatsapp-enquiry").href="https://wa.me/"+number+"?text="+encodeURIComponent(draft);
    if(number)get("whatsapp-enquiry").textContent="WhatsApp Ritzy";
  }
  if(location.protocol.startsWith("http"))fetch("/api/status").then(r=>r.json()).then(s=>{
    server=s.requests===true;
    if(/^\d{8,15}$/.test(s.whatsappNumber||""))number=s.whatsappNumber;
    get("save-enquiry").hidden=!server||!!reference;share();
  }).catch(()=>{});
  get("enquiry-form").onsubmit=e=>{
    e.preventDefault();if(isBag&&!lines().length)return;
    if(!isBag&&!get("enquiry-product").value.trim()){
      get("enquiry-product").value="";
      get("enquiry-product").reportValidity();
      return;
    }
    message=title+"\n"+selection()+"\n"+get("enquiry-notes").value.trim();
    token=crypto.randomUUID();reference="";
    get("save-result").textContent="";get("enquiry-form").hidden=true;get("enquiry-review").hidden=false;get("save-enquiry").hidden=!server;share();get("review-title").focus();
  };
  get("edit-enquiry").onclick=()=>{get("enquiry-review").hidden=true;get("enquiry-form").hidden=false;};
  get("copy-enquiry").onclick=async()=>{
    try{await navigator.clipboard.writeText(get("review-text").textContent);get("copy-enquiry").textContent="Copied";}catch{const range=document.createRange();range.selectNodeContents(get("review-text"));getSelection().removeAllRanges();getSelection().addRange(range);get("copy-enquiry").textContent="Text selected for copying";}
  };
  get("save-enquiry").onsubmit=async e=>{
    e.preventDefault();
    const submit=e.target.querySelector("button");submit.disabled=true;
    try {
      const r=await fetch("/api/requests",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token,type:isBag?"order":mode==="prebook"?"prebook":"personalize",name:get("customer-name").value,email:get("customer-email").value,message})});
      const data=await r.json();if(!r.ok||!data.reference)throw Error();
      reference=data.reference;get("save-result").textContent="Saved on this store server. Reference "+reference+". Share your enquiry with Ritzy below.";get("save-enquiry").hidden=true;share();
    }catch{get("save-result").textContent="Could not save. Retry or share the reviewed request below.";}finally{submit.disabled=false;}
  };
})();

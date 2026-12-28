(() => {
  const products = window.RitzyBrowse?.products || window.RITZY_PRODUCTS;
  const departments = window.RitzyDepartments;
  const params = new URLSearchParams(location.search);
  const byId = id => document.getElementById(id);
  const money = value => value == null ? "Price pending · Request availability" : new Intl.NumberFormat("en-IN", {style:"currency", currency:"INR", maximumFractionDigits:0}).format(value);
  const linkFor = id => "product.html?id=" + encodeURIComponent(id);
  const deptFor = key => "shop.html?department=" + encodeURIComponent(key);
  const art = {
    "smart-watch":"assets/final.webp", "game-tech-corner":"assets/sg.webp",
    "computer-accessories":"assets/ca.webp", "wellness-tech":"assets/try-6.webp",
    "smart-living":"assets/sl.webp"
  };
  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function anchor(href,label,cls) {
    const a=el("a",label,cls); a.href=href; return a;
  }
  function picture(path, label, cls) {
    const node=el("img",null,cls); node.src=path; node.alt=label; node.loading="lazy"; return node;
  }
  function card(product) {
    const a=anchor(linkFor(product.id),null,"listing");
    if (product.image) {
      const photo = el("div", null, "listing-photo");
      photo.append(picture(product.image, "", "mini"));
      a.append(photo);
    }
    a.append(el("small",departments[product.department]),el("strong",product.name),el("span",money(product.price),"money"));
    return a;
  }
  function shop() {
    window.RitzyBrowse?.navigation(document.querySelector(".collection-banner"), "all");
    const requested=params.get("department");
    const department=Object.hasOwn(departments,requested)?requested:"";
    const pool=products.filter(p=>!department||p.department===department);
    const heading=departments[department]||"All products";
    byId("shop-title").textContent=heading;
    document.title=heading+" | Ritzy Gadgets";
    const banner=byId("shop-art");
    const feature=pool.find(p=>p.image);
    if (art[department]) {
      banner.classList.remove("cutout"); banner.replaceChildren(picture(art[department],heading+" collection"));
    } else if (department && feature) {
      banner.replaceChildren(picture(feature.image,feature.name));
    } else if (department) { banner.hidden=true; }
    const makeDept=(key,label,count)=>{
      const a=anchor(key?deptFor(key):"shop.html",label);
      a.append(el("small",count));
      if(key===department)a.setAttribute("aria-current","page");
      return a;
    };
    byId("departments").append(makeDept("","All products",products.length));
    for (const [key,label] of Object.entries(departments))
      byId("departments").append(makeDept(key,label,products.filter(p=>p.department===key).length));
    const field=byId("term"),sort=byId("sort");
    field.value=params.get("q")||"";
    if ([...sort.options].some(o=>o.value===params.get("sort"))) sort.value=params.get("sort");
    let limit=24;
    function render() {
      const query=field.value.trim().toLowerCase();
      const rows=pool.filter(p=>window.RitzyBrowse?.matches(p,query) ?? p.name.toLowerCase().includes(query));
      rows.sort((a,b)=>{
        if(sort.value==="za") return b.name.localeCompare(a.name);
        if(sort.value==="name") return a.name.localeCompare(b.name);
        if(sort.value==="featured") return Number(!!b.image)-Number(!!a.image);
        if(a.price==null||b.price==null) return Number(a.price==null)-Number(b.price==null);
        return sort.value==="low"?a.price-b.price:b.price-a.price;
      });
      byId("results").replaceChildren(...rows.slice(0,limit).map(card));
      byId("results-count").textContent=rows.length?(Math.min(limit,rows.length)+" of "+rows.length+" products"):"No matching products";
      byId("load").hidden=limit>=rows.length;
      byId("reset").hidden=!query;
    }
    function update() {
      limit=24;
      const url=new URL(location.href);
      if (field.value.trim()) url.searchParams.set("q",field.value.trim()); else url.searchParams.delete("q");
      if(sort.value==="featured") url.searchParams.delete("sort"); else url.searchParams.set("sort",sort.value);
      try {history.replaceState(history.state,"",url.href);} catch {}
      render();
    }
    field.addEventListener("input",update);sort.addEventListener("change",update);
    byId("load").addEventListener("click",()=>{limit+=24;render();});
    byId("reset").addEventListener("click",()=>{field.value="";update();field.focus();});render();
  }
  function item() {
    const root=byId("item");
    const p=products.find(row=>row.id===params.get("id"));
    if (!p) {root.append(el("h1","Product unavailable"),anchor("shop.html","Browse the catalog","pill"));return;}
    const department=departments[p.department];
    document.title=p.name+" | Ritzy Gadgets";
    const crumbs=el("div",null,"trail");
    crumbs.append(anchor("index.html","Home")," / ",anchor(deptFor(p.department),department)," / ",p.name);
    if(p.group) crumbs.append(" / ",anchor(p.group+".html#products",p.groupName+" collection"));
    const layout=el("div",null,"item-layout");
    const copy=el("section",null,"item-copy");
    copy.append(el("p",department,"overline"),el("h1",p.name),el("p",money(p.price),"cost"));
    if(p.price!=null)copy.append(el("small","Catalog price · Confirm availability with Ritzy","quiet"));
    copy.append(el("p","Specifications, price, stock, fulfilment route and delivery date are pending confirmation.","quiet"));
    const facts=el("dl",null,"specs");
    for (const label of ["Exact variant and compatibility","Shipping class and destination delivery","Warranty and returns","Supplier stock check"]) facts.append(el("dt",label),el("dd","Pending confirmation"));
    copy.append(facts);
    const figure=el("figure",null,"item-photo"); 
    if (p.image) figure.append(picture(p.image,p.name));
    else if (art[p.department]) {
      figure.classList.add("collection");
      figure.append(picture(art[p.department],department+" collection"),el("figcaption",department+" collection"));
    } else {
      layout.classList.add("text-product");
    }
    const form=el("form");
    const qty=el("input");qty.type="number";qty.min="1";qty.max="99";qty.required=true;qty.value="1";
    const label=el("label","Quantity");label.append(qty);
    const add=el("button","Add to enquiry bag","pill");add.type="submit";
    const bag=anchor("bag.html","View bag","under");
    const status=el("p",null,"quiet");status.setAttribute("role","status");
    form.append(label,add);copy.append(form,bag,status);
    form.addEventListener("submit",e=>{
      e.preventDefault();if(!form.reportValidity())return;
      window.RitzyBag.add(p.id,Number(qty.value));
      const line=window.RitzyBag.entries().find(x=>x.id===p.id);
      status.textContent=(line?.quantity||0)+" in your bag.";
    });
    const inquiry=anchor("inquiry.html?type=personalize&product="+encodeURIComponent(p.name),"Ask about this product","under");
    copy.append(inquiry);
    if (p.specs.length) {
      const dl=el("dl",null,"specs");
      p.specs.forEach(([key,val])=>dl.append(el("dt",key),el("dd",val)));
      copy.append(dl);
    }
    const source=el("p",null,"quiet");
    source.append(anchor(p.source,p.source.includes("/product/")?"Original Ritzy listing ↗":"Original Ritzy collection ↗","under"));
    copy.append(source);
    if(!layout.classList.contains("text-product"))layout.append(figure);
    layout.append(copy);
    const more=el("section",null,"item-related");
    const related=products.filter(x=>x.department===p.department&&x.id!==p.id).sort((a,b)=>Number(!!b.image)-Number(!!a.image)).slice(0,3);
    const cards=el("div",null,"result-list");cards.append(...related.map(card));
    more.append(el("h2","More in "+department),cards);
    root.append(crumbs,layout,more);
  }
  if(byId("shop-title"))shop();
  if(byId("item"))item();
})();

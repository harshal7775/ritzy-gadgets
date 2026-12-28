(() => {
  "use strict";
  const { names, uses, items } = window.RitzyCollections;
  const categories = {...window.RitzyDepartments, "skin-care":"Skin Care"};
  const normalize = text => text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g, "");
  const aliases = [
    [/smart\s*watch/i, "watch wearable smartwatch"],
    [/power\s*bank/i, "portable charger powerbank"],
    [/earbuds|earphones/i, "earbuds earphones tws"],
    [/glasses/i, "eyewear"], [/\bar\b/i, "augmented reality"], [/\bvr\b/i, "virtual reality"],
    [/gaming case|pc case/i, "cabinet tower"], [/unicycle|scooter/i, "electric mobility"],
    [/skin|facial/i, "skincare"], [/photo frame/i, "digital frame"]
  ];
  const products = window.RITZY_PRODUCTS.map(p => {
    const [group, use, rank, sku, extra = [], display] = items[p.id] || [];
    const name = display || p.name;
    const tags = [p.department,...extra];
    const terms = [name, p.name, p.id, sku, p.source.split("/product/")[1],
      names[group], uses[use], ...tags.map(k=>categories[k]),
      ...(p.importedSpecs || []).filter(([k])=>/model|brand/i.test(k)).map(pair=>pair[1]),
      ...aliases.filter(([re])=>re.test(p.name)).map(pair=>pair[1])];
    return {...p, name, group, groupName:names[group], use, tags,
      priority:rank ?? Infinity, terms:normalize(terms.join(" "))};
  });
  function matches(p,query){
    return query.trim().split(/\s+/).every(word => p.terms.includes(normalize(word)));
  }
  function element(tag,text,cls){
    const node=document.createElement(tag);
    if(text!=null)node.textContent=text;
    if(cls)node.className=cls;
    return node;
  }
  function navigation(container,active){
    const nav=active==="all"?element("nav",null,"range-switch"):container;
    nav.setAttribute("aria-label","Browse collections");
    for(const [key,label] of Object.entries({...names,all:"All products"})){
      const link=element("a",label);
      link.href=key==="all"?"shop.html":key+".html";
      link.append(element("span",key==="all"?products.length:products.filter(p=>p.group===key).length));
      if(key===active)link.setAttribute("aria-current","page");
      nav.append(link);
    }
    if(active==="all")container.after(nav);
  }

  window.RitzyBrowse={products,matches,navigation};
  const root=document.querySelector("[data-collection]");
  if(!root)return;
  const active=root.dataset.collection;
  const pool=products.filter(p=>p.group===active);
  const get=id=>document.getElementById(id);
  const query=get("query"), category=get("category"), usage=get("usage"), order=get("order");
  const reset=get("clear-filters"), grid=get("cards"), count=get("match-count");
  navigation(root.querySelector(".range-switch"),active);
  const params=new URLSearchParams(location.search);
  query.value=params.get("q")||"";
  function options(selector,label,dictionary,test){
    selector.add(new Option(label,""));
    for(const [key,title] of Object.entries(dictionary)){
      const total=pool.filter(p=>test(p,key)).length;
      if(total)selector.add(new Option(title+" ("+total+")",key));
    }
  }
  options(category,"All categories",categories,(p,k)=>p.tags.includes(k));
  options(usage,"All use cases",uses,(p,k)=>p.use===k);
  for(const select of [category,usage,order]){
    if([...select.options].some(o=>o.value===params.get(select.id)))select.value=params.get(select.id);
  }
  function card(p,index){
    const a=element("a",null,"range-card");
    a.href="product.html?id="+encodeURIComponent(p.id);
    const photo=element("div",null,"range-photo"), img=new Image();
    img.alt="";img.decoding="async";img.loading=index<4?"eager":"lazy";img.src=p.image;
    photo.append(img);
    const title=element("h2",p.name);
    const action=element("span",active==="elite"?"View details":"Check availability","range-action");
    const arrow=element("span","↗");arrow.setAttribute("aria-hidden","true");action.append(arrow);
    a.append(photo,element("small",categories[p.department]),title,action);
    return a;
  }
  function render(update=false){
    const typed=query.value.trim();
    const rows=pool.filter(p=>(!category.value||p.tags.includes(category.value)) &&
      (!usage.value||p.use===usage.value) && matches(p,typed));
    rows.sort((a,b)=>{
      if(order.value==="featured")return a.priority-b.priority || a.name.localeCompare(b.name);
      return (order.value==="za"?-1:1)*a.name.localeCompare(b.name);
    });
    const filtered=!!(typed||category.value||usage.value);
    count.textContent=(filtered?rows.length+" of ":"")+pool.length+" products";
    reset.hidden=!filtered&&order.value==="featured";
    grid.replaceChildren(...rows.map(card));
    if(!rows.length){
      const panel=element("div",null,"range-empty");
      const all=element("a",typed?"Search all products ↗":"Browse all products ↗");
      all.href="shop.html"+(typed?"?q="+encodeURIComponent(typed):"");
      panel.append(element("h2","No matches in "+names[active]),element("p","Try a different category or clear the filters."),all);
      grid.append(panel);
    }
    if(update){
      const url=new URL(location.href);
      for(const [k,v] of Object.entries({q:typed,category:category.value,usage:usage.value,order:order.value==="featured"?"":order.value})){
        if(v)url.searchParams.set(k,v);else url.searchParams.delete(k);
      }
      try{history.replaceState(history.state,"",url)}catch{/* Local file previews may restrict history changes. */}
    }
  }
  query.addEventListener("input",()=>render(true));
  for(const field of [category,usage,order])field.addEventListener("change",()=>render(true));
  reset.addEventListener("click",()=>{
    query.value=category.value=usage.value="";order.value="featured";render(true);query.focus();
  });
  render();
})();

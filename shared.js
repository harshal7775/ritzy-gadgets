(() => {
  const departments = {
    "smart-watch":"Smartwatches", "game-tech-corner":"Game Tech Corner",
    "computer-accessories":"Computer Accessories", "smart-accessories":"Smart Accessories",
    "smart-home":"Smart Home", "smart-living":"Smart Living", "wellness-tech":"Wellness Tech"
  };
  window.RitzyDepartments = departments;
  const brand = '<a class="logo" href="index.html" aria-label="Ritzy Gadgets home"><i>R</i>ritzy<span>gadgets</span></a>';
  const header = document.querySelector("header[data-shell]");
  const footer = document.querySelector("footer[data-shell]");
  if (header) {
    const destinations = [
      ["discover.html", "Discover"], ["elite.html", "Elite"],
      ["exclusives.html", "Exclusives"], ["prebooking.html", "New Launches"],
      ["business.html", "Business & Bulk"], ["help.html", "Support"]
    ];
    const categoryLinks = Object.entries(departments).map(([id,label]) => '<a href="shop.html?department='+id+'">'+label+'</a>').join("");
    const navigation = '<details class="shop-menu"><summary>Shop</summary><div><a href="shop.html">All products</a>'+categoryLinks+'<a href="deals.html">Deal Of The Day</a></div></details>' + destinations.map(([href,label]) => '<a href="'+href+'">'+label+'</a>').join("");
    header.innerHTML = brand + '<nav id="site-nav" aria-label="Main navigation">' + navigation + '</nav><div class="shell-actions"><a class="bag-link" href="bag.html">Bag <span data-count>0</span></a><button class="mobile-menu" type="button" aria-controls="site-nav" aria-expanded="false">Menu</button></div>';
    const toggle = header.querySelector(".mobile-menu");
    header.querySelector(".shop-menu").addEventListener("toggle",event => {
      if (event.target.open) event.target.querySelector("a").focus();
    });
    const page=location.pathname.split("/").pop() || "index.html";
    for(const link of header.querySelectorAll("a[href]")){
      if(link.getAttribute("href")===page)link.setAttribute("aria-current","page");
    }
    function close() {
      header.querySelector(".shop-menu").open=false;
      header.querySelector("nav").classList.remove("open");
      toggle.setAttribute("aria-expanded","false");
    }
    toggle.addEventListener("click", () => {
      const open = header.querySelector("nav").classList.toggle("open");
      toggle.setAttribute("aria-expanded",String(open));
    });
    document.addEventListener("keydown",e => {if (e.key === "Escape") close();});
    document.addEventListener("click",e => {if (!header.contains(e.target)) close();});
    const update = () => header.querySelector("[data-count]").textContent = window.RitzyBag?.count() || 0;
    update();
    window.RitzyBag?.subscribe(update);
    window.addEventListener("pageshow",update);
  }
  if (footer) {
    const links = Object.entries(departments).map(([id,label])=>'<a href="shop.html?department='+id+'">'+label+'</a>').join("");
    footer.innerHTML = '<div class="foot-brand">'+brand+'<p>The Capital, 70 G-Block Road,<br>BKC, Bandra East, Mumbai 400051.</p><a href="mailto:connect@ritzygadgets.com">Connect@ritzygadgets.com</a></div><div><strong>Shop Category</strong>'+links+'</div><div><strong>Explore</strong><a href="discover.html">Discover</a><a href="elite.html">Elite</a><a href="exclusives.html">Exclusives</a><a href="business.html">Business &amp; Bulk</a><a href="exclusive.html">Exclusive</a><a href="prebooking.html">Pre Book Gadgets</a><a href="deals.html">Deal Of The Day</a><a href="journal.html">Videos &amp; articles</a><a href="about.html">About us</a></div><div><strong>Customer care</strong><a href="bag.html">Shopping bag</a><a href="inquiry.html?type=personalize">Personalized orders</a><a href="contact.html">Contact us</a><a href="help.html">Shipping, returns &amp; policies</a><a href="https://ritzygadgets.com/my-account/">Original store account ↗</a></div>';
  }
})();

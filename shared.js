(() => {
  const departments = {
    "smart-watch":"Smartwatches", "game-tech-corner":"Game Tech Corner",
    "computer-accessories":"Computer Accessories", "smart-accessories":"Smart Accessories",
    "smart-home":"Smart Home", "smart-living":"Smart Living", "wellness-tech":"Wellness Tech"
  };
  window.RitzyDepartments = departments;
  const brand = '<a class="logo" href="index.html" aria-label="Ritzy Gadgets home"><svg width="33" height="33" viewBox="0 0 36 36" aria-hidden="true"><path fill="#ff6927" d="M7 4h17a9 9 0 0 1 3 17.5L34 32H23l-8-15h8a3 3 0 0 0 0-6H5zM5 14h9L9 32H0z"/></svg>ritzy<span>gadgets</span></a>';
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
    header.innerHTML = brand + '<nav id="site-nav" aria-label="Main navigation">' + navigation + '</nav><div class="shell-actions"><a href="shop.html#term" class="quick-search" aria-label="Search the catalog"><svg width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></a><a class="bag-link" href="bag.html"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16l1 14H3zM8 9V6a4 4 0 0 1 8 0v3"/></svg><span class="bag-label">Bag</span> <span data-count>0</span></a><button class="mobile-menu" type="button" aria-controls="site-nav" aria-expanded="false">Menu</button></div>';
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
    const update = () => {
      const count = window.RitzyBag?.count() || 0;
      header.querySelector("[data-count]").textContent = count;
      header.querySelector(".bag-link").setAttribute("aria-label", "Enquiry bag, " + count + (count === 1 ? " item" : " items"));
    };
    update();
    window.RitzyBag?.subscribe(update);
    window.addEventListener("pageshow",update);
  }
  if (footer) {
    const links = Object.entries(departments).map(([id,label])=>'<a href="shop.html?department='+id+'">'+label+'</a>').join("");
    footer.innerHTML = '<div class="foot-brand">'+brand+'<p>The Capital, 70 G-Block Road,<br>BKC, Bandra East, Mumbai 400051.</p><a href="mailto:connect@ritzygadgets.com">Connect@ritzygadgets.com</a></div><div><strong>Shop Category</strong>'+links+'</div><div><strong>Explore</strong><a href="discover.html">Discover</a><a href="elite.html">Elite</a><a href="exclusives.html">Exclusives</a><a href="business.html">Business &amp; Bulk</a><a href="exclusive.html">Exclusive</a><a href="orza-ring">ÖRZA Ring</a><a href="prebooking.html">Pre Book Gadgets</a><a href="deals.html">Deal Of The Day</a><a href="journal.html">Videos &amp; articles</a><a href="about.html">About us</a></div><div><strong>Customer care</strong><a href="bag.html">Shopping bag</a><a href="inquiry.html?type=personalize">Personalized orders</a><a href="contact.html">Contact us</a><a href="help.html">Shipping, returns &amp; policies</a><a href="https://ritzygadgets.com/my-account/">Original store account ↗</a></div>';
  }
  if (location.protocol === "file:") {
    document.querySelectorAll('a[href="orza-ring"]').forEach(link=>link.href="orza-ring.html");
  }
})();

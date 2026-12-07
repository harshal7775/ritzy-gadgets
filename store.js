const $ = (selector) => document.querySelector(selector);
const scenes = [
  ["Smartwatches", "Ritzy", "Timepieces", "Unleash style and smarts on your wrist.", "smart-watch"],
  ["Game Tech Corner", "Smart", "Gaming", "Elevate your gaming arsenals with Ritzy’s elite collection.", "game-tech-corner"],
  ["Computer Accessories", "Computer", "Accessories", "Crafting the ultimate computing experience with Smart Ritzy Gadgets.", "computer-accessories"]
];
const stage = $(".stage");
const art = [...document.querySelectorAll(".hero-art img")];
const selectors = [...document.querySelectorAll(".picker button")];
const track = $(".track");
const pinned = $(".pinned");
const staticLayout = matchMedia("(max-width:600px), (prefers-reduced-motion: reduce), (max-height:560px) and (orientation: landscape)");
let scene = -1;
let frame = 0;
let staticScene = 0;

function setScene(index) {
  if (index === scene) return;
  scene = index;
  const [department, first, last, caption, key] = scenes[index];
  $("#department").textContent = department;
  $("#heading").replaceChildren(first, document.createElement("br"), last);
  $("#caption").textContent = caption;
  $("#caption").hidden = !caption;
  $("#shop").href = "shop.html?department=" + key;

  $("#number").textContent = String(index + 1).padStart(2, "0");
  stage.dataset.scene = index;
  art.forEach((image, i) => { image.hidden = i !== index; });
  selectors.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
}

function draw() {
  frame = 0;
  const distance = Math.max(1, track.offsetHeight - pinned.offsetHeight);
  const position = staticLayout.matches ? staticScene :
    Math.min(2, Math.max(0, -track.getBoundingClientRect().top / distance * 2));
  const active = Math.round(position);
  setScene(active);
  const phase = position * Math.PI;
  const arcX = Math.sin(phase) * 13;
  const arcY = (1 - Math.cos(phase)) * 6;
  const rotation = (active === 0 ? -13 : 0) - Math.sin(phase) * 15;
  art[active].style.transform = `translate(${arcX}%, ${arcY}%) rotate(${rotation}deg) scale(${.94 + .06 * Math.cos(phase)})`;
}

function scheduleDraw() {
  if (!frame) frame = requestAnimationFrame(draw);
}

document.documentElement.classList.add("enhanced");
function fitProductImages() {
  stage.style.setProperty("--pixel-ratio", Math.max(1, window.devicePixelRatio || 1));
  scheduleDraw();
}
fitProductImages();
draw();
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      window.addEventListener("scroll", scheduleDraw, {passive:true});
      scheduleDraw();
    } else {
      window.removeEventListener("scroll", scheduleDraw);
    }
  }).observe(track);
} else {
  window.addEventListener("scroll", scheduleDraw, {passive:true});
}
window.addEventListener("resize", fitProductImages);
staticLayout.addEventListener("change", scheduleDraw);
selectors.forEach((button, index) => button.addEventListener("click", () => {
  staticScene = index;
  if (staticLayout.matches) draw();
  else window.scrollTo({top: window.scrollY + track.getBoundingClientRect().top +
    (track.offsetHeight - pinned.offsetHeight) * index / 2, behavior:"smooth"});
}));

const groups = [...document.querySelectorAll(".department")];
const search = $("#search");
function filterProducts() {
  const query = search.value.trim().toLowerCase();
  let total = 0;
  groups.forEach(group => {
    let matches = 0;
    group.querySelectorAll("li").forEach(row => {
      const match = row.textContent.toLowerCase().includes(query);
      row.hidden = !match;
      if (match) matches++;
    });
    total += matches;
    group.hidden = !matches;
    group.open = query ? matches > 0 : group === groups[0];
  });
  $("#count").textContent = query ? `${total} matching products` : "";
  $("#empty").hidden = total !== 0;
}
search.addEventListener("input", filterProducts);
$("#clear").addEventListener("click", () => {search.value = ""; filterProducts(); search.focus();});
function openDepartment(hash) {
  const group = groups.find(item => "#" + item.id === hash);
  if (!group) return;
  search.value = "";
  filterProducts();
  group.open = true;
  group.scrollIntoView();
}
document.addEventListener("click", event => {
  const link = event.target.closest("[data-dept]");
  if (link) openDepartment(link.hash);
});
groups[0].open = true;
openDepartment(location.hash);
window.addEventListener("hashchange", () => openDepartment(location.hash));


const showcase = document.querySelector(".features-grid");
const panels = [...showcase.querySelectorAll(".featured-tile")];
const categoryMenu = document.createElement("div");
categoryMenu.className = "showcase-menu";
categoryMenu.setAttribute("role","group");
categoryMenu.setAttribute("aria-label","Featured categories");
const buttons = panels.map((panel,index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = panel.querySelector("h3").textContent;
  panel.id = "featured-category-" + index;
  button.setAttribute("aria-controls",panel.id);
  button.addEventListener("click", () => showCategory(index));
  categoryMenu.append(button);
  return button;
});
function showCategory(index) {
  panels.forEach((panel,i) => {
    panel.hidden = i !== index;
    buttons[i].setAttribute("aria-pressed",String(i === index));
  });
}
showCategory(0);
showcase.prepend(categoryMenu);
showcase.classList.add("category-showcase");

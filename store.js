const $ = (selector) => document.querySelector(selector);
const scenes = [
  ["Smartwatches", "Time in", "motion.", "Explore smartwatches for training, travel and everyday wear.", "smart-watch", "Explore watches"],
  ["Game Tech Corner", "Step into", "the game.", "Find headsets, controllers and accessories for your gaming setup.", "game-tech-corner", "Explore gaming"],
  ["Computer Accessories", "Room to", "create.", "Browse portable displays and accessories for your workspace.", "computer-accessories", "Explore accessories"]
];
const stage = $(".stage");
const art = [...document.querySelectorAll(".hero-art img")];
const selectors = [...document.querySelectorAll(".picker button")];
let scene = -1;

function setScene(index) {
  if (index === scene) return;
  scene = index;
  const [department, first, last, caption, key, label] = scenes[index];
  $("#department").textContent = department;
  $("#heading").replaceChildren(first, document.createElement("br"), last);
  $("#caption").textContent = caption;
  $("#caption").hidden = !caption;
  $("#shop").href = "shop.html?department=" + key;

  $("#shop-label").textContent = label;
  $("#number").textContent = String(index + 1).padStart(2, "0");
  stage.dataset.scene = index;
  art.forEach((image, i) => { image.hidden = i !== index; });
  selectors.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
}

setScene(0);
selectors.forEach((button, index) => button.addEventListener("click", () => setScene(index)));
document.querySelectorAll("[data-step]").forEach(button => {
  button.addEventListener("click", () => setScene((scene + Number(button.dataset.step) + scenes.length) % scenes.length));
});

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
    group.open = Boolean(query && matches);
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
openDepartment(location.hash);
window.addEventListener("hashchange", () => openDepartment(location.hash));

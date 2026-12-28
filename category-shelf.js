(() => {
  const rail = document.getElementById('category-rail');
  if (!rail) return;
  const tools = rail.nextElementSibling;
  const [back, next] = tools.querySelectorAll('button');
  function sync() {
    const end = rail.scrollWidth - rail.clientWidth;
    tools.hidden = end <= 1;
    back.disabled = rail.scrollLeft <= 1;
    next.disabled = rail.scrollLeft >= end - 1;
  }
  function advance(direction) {
    const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
    rail.scrollBy({ left: direction * step * Math.max(1, Math.floor(rail.clientWidth / step) - 1) });
  }
  back.addEventListener('click', () => advance(-1));
  next.addEventListener('click', () => advance(1));
  rail.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
})();

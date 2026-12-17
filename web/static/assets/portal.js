/* Homepage game filters. Without JavaScript every game stays visible and the chips stay hidden. */
(() => {
  const group = document.querySelector('.filters');
  const grid = document.querySelector('.portal-grid');
  if (!group || !grid) return;
  const items = [...grid.children];
  const empty = document.querySelector('.games-empty');
  const buttons = [...group.querySelectorAll('.filter')];

  function apply(filter) {
    let shown = 0;
    for (const item of items) {
      const match = filter === 'all' || (item.dataset.filters || '').split(' ').includes(filter);
      item.hidden = !match;
      if (match) shown += 1;
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    if (empty) empty.hidden = shown > 0;
  }

  for (const button of buttons) button.addEventListener('click', () => apply(button.dataset.filter));
  group.hidden = false;
  apply('all');
})();

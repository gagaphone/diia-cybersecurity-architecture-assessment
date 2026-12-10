// Small progressive-enhancement layer: mobile navigation and risk-register filter.
(() => {
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('primaryNav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const filter = document.getElementById('riskFilter');
  const body = document.getElementById('riskTableBody');
  const count = document.getElementById('riskCount');
  if (filter && body && count) {
    const rows = [...body.querySelectorAll('tr')];
    const update = () => {
      const value = filter.value;
      let visible = 0;
      rows.forEach(row => {
        const show = value === 'all' || row.dataset.rating === value;
        row.hidden = !show;
        if (show) visible += 1;
      });
      count.textContent = `Showing ${visible} ${visible === 1 ? 'risk' : 'risks'}`;
    };
    filter.addEventListener('change', update);
    update();
  }
})();

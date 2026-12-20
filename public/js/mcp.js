// MCP page: tip buttons open the matching Square Payment Link from config.js.
(function () {
  const tips = window.GRYSKLL.tips;
  document.querySelectorAll('#tips [data-tip]').forEach(a => {
    const link = tips[a.dataset.tip];
    if (link && !link.startsWith('[')) a.href = link;
    else a.addEventListener('click', e => { e.preventDefault(); a.closest('.tipbox').querySelector('p').textContent = 'Mockup: the Square payment links for tips are not set up yet.'; });
  });
})();

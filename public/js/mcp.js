// MCP page: the tip box uses the kit's tip links (kit/gryskll-chrome.js), the same ones as every
// Proceeds Push Projects strip. Until the links exist, the box says so instead of pretending.
(function () {
  const box = document.getElementById('tips');
  if (!box) return;
  const tips = (window.GRYSKLL_KIT && window.GRYSKLL_KIT.tips || []).filter(t => t.url);
  if (!tips.length) { box.innerHTML = '<p style="margin:0">Tip links are on the way.</p>'; return; }
  box.innerHTML = tips.map(t => `<a href="${t.url}" target="_blank" rel="noopener">${t.label}</a>`).join('');
})();

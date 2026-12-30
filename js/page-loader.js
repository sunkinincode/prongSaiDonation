const partialRoot = document.getElementById('page-partials');
const partialOrder = [
  'overview', 'campaigns', 'history', 'line-setup', 'fund-portal'
];

if (partialRoot && window.PAGE_PARTIALS) {
  partialRoot.innerHTML = partialOrder
    .map((name) => window.PAGE_PARTIALS[name] || '')
    .join('\n');
}

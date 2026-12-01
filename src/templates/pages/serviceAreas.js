const { layout, site, esc } = require('../layout');
const C = require('../components');
const { locations } = require('../../data/locations');

module.exports = function serviceAreas() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
  ];

  const cardFor = (l) =>
    `<li><a class="area-link" href="/areas/${l.slug}" data-name="${esc(l.name.toLowerCase())}">${C.icon('pin', 'icon icon-sm icon-accent')}<span>${esc(l.name)}</span></a></li>`;

  const jsonLd =
    C.jsonLdScript(C.breadcrumbSchema(crumbs)) +
    C.jsonLdScript({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Rental turnover and property rehab service areas in Greater Cleveland',
      numberOfItems: locations.length,
      itemListElement: locations.map((l, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `Rental turnovers & property rehabs in ${l.name}, OH`,
        url: `${site.url}/areas/${l.slug}`,
      })),
    });

  const body = `
  ${C.breadcrumbTrail(crumbs)}
  <section class="page-hero center">
    <div class="container">
      <span class="eyebrow">Service areas</span>
      <h1>Rental Turnovers &amp; Property Rehabs Across Greater Cleveland</h1>
      <p class="lead">${esc(site.name)} works in ${locations.length} communities on Cleveland’s east side, from our home base in ${esc(site.address.locality)} out through the Heights, the Mayfield Road corridor, and the lakefront. Rental turnovers and property rehabs for landlords, investors, and property managers. Pick your city for details.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <ul class="area-list area-list-lg">${locations.map(cardFor).join('')}</ul>
    </div>
  </section>

  ${C.ctaBand('Not sure if your property is in our area?', 'Just ask. Call or text us and we’ll let you know right away.')}
  `;

  return {
    path: 'service-areas.html',
    html: layout({
      title: `Service Areas | Rental Turnovers & Rehabs | ${site.name}`,
      description:
        `Rental turnovers and property rehabs in ${locations.length} east side Cleveland communities, including Cleveland Heights, University Heights, South Euclid, Beachwood, Shaker Heights and Euclid. Find your city.`,
      path: '/service-areas',
      body,
      jsonLd,
    }),
  };
};

const { layout, site, esc } = require('../layout');
const C = require('../components');

module.exports = function services() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Rental turnovers and property rehabs',
    provider: { '@id': site.url + '/#business' },
    areaServed: C.AREA_SERVED,
    description: C.SERVICE_SUMMARY,
  };

  const jsonLd =
    C.jsonLdScript(C.breadcrumbSchema(crumbs)) + C.jsonLdScript(serviceSchema);

  const body = `
  ${C.breadcrumbTrail(crumbs)}
  <section class="page-hero services-hero">
    <div class="container services-hero-inner">
      <div class="services-hero-copy">
        <span class="eyebrow">Services</span>
        <h1>The Trades Behind Every Turnover &amp; Rehab</h1>
        <p class="lead">Painting, flooring, drywall, carpentry, and finishing work for landlords, investors, and property managers across Greater Cleveland, scoped as part of a rental turnover or property rehab.</p>
        <div class="hero-actions">
          <a class="btn btn-accent btn-lg" href="${site.primaryCta.href}">${esc(site.primaryCta.label)}</a>
          ${C.callButton()}
        </div>
        ${C.ctaNote()}
      </div>
      <figure class="services-hero-media">
        <img src="/images/services-tools.jpg" width="600" height="450"
             alt="A tape measure, square, pliers, wrench and drill" loading="eager" decoding="async">
      </figure>
    </div>
  </section>

  <section class="section" aria-labelledby="trades-h">
    <div class="container">
      <div class="section-head center">
        <span class="eyebrow">Trades we cover</span>
        <h2 id="trades-h">What goes into a turn or rehab</h2>
        <p class="lead">Each of these is handled as part of the larger project, so the unit is finished as a whole.</p>
      </div>
      <div class="trade-grid">${C.serviceDetail()}</div>
      <div class="mt-lg">${C.estimateCta()}</div>
    </div>
  </section>

  <section class="section section-soft" aria-labelledby="rt-h">
    <div class="container pos-callout">
      <div class="pos-callout-copy">
        <span class="eyebrow">Landlords &amp; investors</span>
        <h2 id="rt-h">Rental turnovers &amp; make-readies</h2>
        <p>Between tenants, we handle the whole make-ready on single-family rentals, duplexes, and apartments: paint, drywall, flooring, fixtures, and the punch list, scoped as one project.</p>
        <a class="btn btn-accent" href="/rental-turnovers">Rental turnover services</a>
      </div>
      <div class="pos-callout-card">
        ${C.icon('home', 'icon icon-xl icon-accent')}
        <p class="pos-callout-stat">Less vacancy, less hassle</p>
        <p>We schedule around your move-out date so the unit is not sitting empty.</p>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="rehab-h">
    <div class="container pos-callout">
      <div class="pos-callout-copy">
        <span class="eyebrow">Investors &amp; owners</span>
        <h2 id="rehab-h">Property rehabs</h2>
        <p>Renovation work between tenants or before a sale: painting, flooring, drywall, tile, and finish carpentry. Send the scope or set up a walkthrough and we will put together an itemized estimate.</p>
        <a class="btn btn-accent" href="/contact?tier=Property%20rehab">Request a rehab estimate</a>
      </div>
      <div class="pos-callout-card">
        ${C.icon('roller', 'icon icon-xl icon-accent')}
        <p class="pos-callout-stat">Scoped before work starts</p>
        <p>You see what is included and what it costs up front.</p>
      </div>
    </div>
  </section>

  ${C.processSteps()}

  ${C.ctaBand('Let’s get the unit ready', 'Tell us about the property and we’ll get you a free, honest estimate, no pressure.')}
  `;

  return {
    path: 'services.html',
    html: layout({
      title: `Turnover & Rehab Services | ${site.name}`,
      description:
        'Painting, flooring, drywall, carpentry, tile and punch-list work for rental turnovers and property rehabs in Cleveland Heights, University Heights, South Euclid and Beachwood.',
      path: '/services',
      body,
      jsonLd,
    }),
  };
};

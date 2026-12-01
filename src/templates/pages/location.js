const { layout, site, esc } = require('../layout');
const C = require('../components');
const { locations } = require('../../data/locations');
const { categories } = require('../../data/services');

// Intro phrasings, chosen by index, so pages don't share identical sentence
// structure even though every page also has unique local detail.
// Copy is about rental turnovers and property rehabs; it deliberately avoids
// promising crew size, turnaround times, or full gut-rehab capability.
const introTemplates = [
  (l) =>
    `Rental turnovers and property rehabs in ${l.name}, ${l.county} County. ${site.name} gets units ready for the next tenant and renovates properties between tenants or before sale.`,
  (l) =>
    `${l.name} is ${l.character} We help landlords, investors, and property managers there turn vacant units and rehab properties, scoped as one project.`,
  (l) =>
    `Own or manage rentals in ${l.name}? We handle the paint, drywall, flooring, repairs, and punch list that get a unit back on the market.`,
  (l) =>
    `Turnovers and rehabs for ${l.name} rental properties: painting, flooring, drywall, repairs, and finishing work, focused on the whole project rather than one repair at a time.`,
  (l) =>
    `From a vacant unit between tenants to a rehab before a sale, ${site.name} works with ${l.name} landlords, investors, and property managers on the full scope.`,
  (l) =>
    `${l.name} rental owners call ${site.name} when a unit needs to be turned or a property needs work before it can be rented or listed.`,
  (l) =>
    `Make-readies and rehabs in ${l.name}, Ohio. Send us the address, the timing, and what needs doing, and we will put together an itemized scope.`,
  (l) =>
    `Rental turnovers and property rehabs across ${l.name} and ${l.county} County, for owners with one rental or a whole portfolio.`,
];

function locationFaq(l) {
  const faqs = [
    {
      q: `Do you do rental turnovers and property rehabs in ${l.name}?`,
      a: `Yes. ${l.name} is part of our service area. We handle make-readies between tenants and rehab work such as painting, flooring, drywall, tile, carpentry, and punch lists for landlords, investors, and property managers in ${l.name} and ${l.county} County.`,
    },
  ];

  if (l.pos !== false) {
    faqs.push({
      q: `Do you handle inspection repairs in ${l.name}?`,
      a: `Yes. If a ${l.name} rental or sale inspection flags items, send us the report and we can fold those repairs into the turnover or rehab scope.`,
    });
  }

  faqs.push(
    {
      q: `Are you licensed, insured, and bonded?`,
      a: `Yes. ${site.name} is licensed, insured, and bonded.`,
    },
    {
      q: `How do you price a turnover or rehab in ${l.name}?`,
      a: `Every estimate is free. Pricing depends on the scope, so send the address, photos or a walkthrough, and what needs doing, and we will give you an itemized estimate. Call or text ${site.phone}.`,
    },
    {
      q: `How long does a turnover or rehab take?`,
      a: `It depends on the scope. Send us the move-out or listing date and what needs doing, and we will give you a realistic timeline up front.`,
    }
  );

  return faqs;
}

function renderLocation(l, index) {
  const slug = l.slug;
  const path = `/areas/${slug}`;
  const intro = introTemplates[index % introTemplates.length](l);
  const nearby = l.nearby || [];

  // Match nearby names to real location pages for internal linking.
  const nearbyLinks = nearby
    .map((n) => {
      const match = locations.find((x) => x.name.toLowerCase() === n.toLowerCase());
      return match
        ? `<a href="/areas/${match.slug}">${esc(match.name)}</a>`
        : `<span>${esc(n)}</span>`;
    })
    .join('');

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
    { name: l.name, path },
  ];

  const faqs = locationFaq(l);

  const jsonLd =
    C.jsonLdScript(C.breadcrumbSchema(crumbs)) +
    C.jsonLdScript(
      C.localBusinessSchema({
        name: `${site.name} — ${l.name}`,
        areaServed: {
          '@type': 'City',
          name: `${l.name}, OH`,
          containedInPlace: { '@type': 'AdministrativeArea', name: `${l.county} County, Ohio` },
        },
      })
    ) +
    C.jsonLdScript({
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Rental property turnovers and property rehabs',
      name: `Rental Turnovers & Property Rehabs in ${l.name}, OH`,
      provider: { '@id': site.url + '/#business' },
      areaServed: { '@type': 'City', name: `${l.name}, OH` },
      description: `Rental turnovers and property rehabs for landlords, investors, and property managers in ${l.name}, ${l.county} County, Ohio.`,
    }) +
    C.jsonLdScript({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });

  // A focused trades list for the location page.
  const svcItems = categories
    .map(
      (s) =>
        `<li>${C.icon(s.icon, 'icon icon-sm icon-accent')}<span>${esc(s.name)}</span></li>`
    )
    .join('');

  const faqHtml = faqs
    .map(
      (f) => `<details class="faq-item">
      <summary>${esc(f.q)}</summary>
      <div class="faq-answer"><p>${esc(f.a)}</p></div>
    </details>`
    )
    .join('');

  const body = `
  ${C.breadcrumbTrail(crumbs)}
  <section class="page-hero loc-hero">
    <div class="container">
      <span class="eyebrow">${C.icon('pin', 'icon icon-sm')} Turnovers &amp; rehabs · ${esc(l.name)}, OH</span>
      <h1>Rental Turnovers &amp; Property Rehabs in ${esc(l.name)}, Ohio</h1>
      <p class="lead">${esc(intro)}</p>
      <div class="hero-actions">
        ${C.callButton()}
        <a class="btn btn-outline btn-lg" href="/contact?city=${encodeURIComponent(l.name)}">Request a ${esc(l.name)} estimate</a>
      </div>
    </div>
  </section>

  ${C.trustRow()}

  <section class="section">
    <div class="container prose-wide loc-body">
      <h2>Turnovers and rehabs in ${esc(l.name)}</h2>
      <p>${esc(l.name)} is ${esc(l.character)} The housing stock here is ${esc(l.homes)} Between tenants or before a sale, we scope that work as one project, so the unit is finished as a whole rather than one repair at a time.</p>
      <p>See how we handle <a href="/rental-turnovers">rental turnovers</a>, or our <a href="/property-managers">services for property managers</a>.</p>

      <h2>Work we handle in ${esc(l.name)} turns and rehabs</h2>
      <ul class="loc-services">${svcItems}</ul>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">${C.estimateCta({ heading: `Turning a unit or rehabbing a property in ${l.name}?`, sub: `Call or text us at ${site.phone}, or send the address and what needs doing.` })}</div>
  </section>

  <section class="section" aria-labelledby="faq-h">
    <div class="container prose-wide">
      <div class="section-head">
        <span class="eyebrow">Questions from ${esc(l.name)}</span>
        <h2 id="faq-h">Turnover &amp; rehab FAQs for ${esc(l.name)}, OH</h2>
      </div>
      <div class="faq-list">${faqHtml}</div>
    </div>
  </section>

  ${
    nearbyLinks
      ? `<section class="section section-soft nearby-section" aria-labelledby="near-h">
    <div class="container">
      <h2 id="near-h" class="center">We also serve communities near ${esc(l.name)}</h2>
      <div class="nearby-links">${nearbyLinks}</div>
      <p class="center mt-md"><a class="btn btn-outline" href="/service-areas">View all service areas</a></p>
    </div>
  </section>`
      : ''
  }

  ${C.ctaBand(
    `Have a ${l.name} property to turn or rehab?`,
    `Send the address and the timing, or call or text us, and we’ll take it from there.`
  )}
  `;

  return {
    path: `areas/${slug}.html`,
    html: layout({
      title: `Rental Turnovers & Property Rehabs in ${l.name}, OH | ${site.name}`,
      description: `Rental turnovers and property rehabs in ${l.name}, ${l.county} County, OH, for landlords, investors and property managers. Painting, flooring, drywall, repairs and punch lists.`,
      path,
      body,
      jsonLd,
      bodyClass: 'page-location',
    }),
  };
}

module.exports = function locationPages() {
  return locations.map((l, i) => renderLocation(l, i));
};

const { layout, site, esc } = require('../layout');
const C = require('../components');
const R = require('../../data/reviews');

module.exports = function home() {
  const cities = site.serviceCities.join(' · ');

  // Rating badge under the hero CTAs. Renders only when real reviews exist,
  // and the wording is derived from them (see data/reviews.js) so it can
  // never overstate the rating.
  const ratingBadge = R.enabled
    ? `<a class="rating-badge" href="/reviews">
        <span class="stars" role="img" aria-label="${R.average} out of 5 stars">${
          // Floor, never round: a 4.7 shows four filled stars, not five.
          Array.from({ length: 5 }, (_, i) =>
            C.icon('star', `icon icon-sm ${i < Math.floor(R.average) ? 'star-on' : 'star-off'}`)
          ).join('')
        }</span>
        <span class="rating-text"><strong>${esc(R.ratingLabel)}</strong> · ${R.count} review${R.count === 1 ? '' : 's'}</span>
      </a>`
    : '';

  const jsonLd =
    C.jsonLdScript({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.name,
      url: site.url,
    }) +
    C.jsonLdScript(C.localBusinessSchema()) +
    C.jsonLdScript({
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Rental property turnovers and property rehabs',
      audience: { '@type': 'BusinessAudience', audienceType: 'Landlords, real estate investors, and property managers' },
      provider: { '@id': site.url + '/#business' },
      areaServed: C.AREA_SERVED,
      description: C.SERVICE_SUMMARY,
    });

  const body = `
  <section class="hero">
    <div class="container hero-inner">
      <div class="hero-copy">
        <span class="eyebrow">${esc(site.name)} · ${esc(cities)}</span>
        <h1>Rental Turnovers &amp; Property Rehabs Across the Heights</h1>
        <p class="hero-slogan">Done right. <span class="accent-text">Done clean. Done on time.</span></p>
        <p class="lead">${esc(site.name)} helps landlords, investors and property managers get rental units ready for the next tenant and renovate properties between tenants or before sale. Painting, flooring, drywall, repairs and finishing work, focused on the whole project.</p>
        <div class="hero-actions">
          <a class="btn btn-accent btn-lg" href="${site.primaryCta.href}">${esc(site.primaryCta.label)}</a>
          ${C.callButton()}
        </div>
        ${C.textLink()}
        ${C.ctaNote()}
        ${ratingBadge}
        <ul class="hero-points">
          <li>${C.icon('home', 'icon icon-sm icon-accent')} <a href="/rental-turnovers">Rental turnovers</a></li>
          <li>${C.icon('roller', 'icon icon-sm icon-accent')} Property rehabs</li>
          <li>${C.icon('clipboard', 'icon icon-sm icon-accent')} <a href="/property-managers">Property managers</a></li>
          <li>${C.icon('check', 'icon icon-sm icon-accent')} Licensed, insured &amp; bonded</li>
        </ul>
      </div>
      <div class="hero-visual">
        <img class="hero-photo" src="/images/hero-tools.jpg" width="1200" height="800"
             alt="Drill, hammer, paintbrush and fasteners laid out on a workbench" loading="eager" decoding="async">
      </div>
    </div>
  </section>

  ${C.audienceCards()}

  ${C.projectsBanner()}

  <section class="section" id="services" aria-labelledby="services-h">
    <div class="container">
      <div class="section-head center">
        <span class="eyebrow">The work inside a turn or rehab</span>
        <h2 id="services-h">Painting, flooring, drywall and punch lists</h2>
        <p class="lead">These trades are scoped as parts of a turnover or rehab, so the unit is finished as a whole rather than one repair at a time.</p>
      </div>
      ${C.serviceTiles()}
      <div class="center mt-lg"><a class="btn btn-outline" href="/services">See all services</a></div>
    </div>
  </section>

  ${R.byTopic('rental') ? `<section class="section section-soft" aria-label="Customer review">
    <div class="container prose-wide">${C.reviewQuote(R.byTopic('rental'))}</div>
  </section>` : ''}

  ${C.differentiator()}

  ${C.trustRow()}

  <section class="section quote-band" aria-labelledby="quote-band-h">
    <div class="container quote-band-inner">
      <div class="quote-band-copy">
        <span class="eyebrow">Turnover &amp; rehab estimates</span>
        <h2 id="quote-band-h">Tell us about the property</h2>
        <p>Send the address, the timing, and what needs doing, or <a href="tel:${site.phoneHref}">call</a> or <a href="sms:${site.smsHref}">text</a> ${esc(site.phone)}. We reply fast, usually the same day.</p>
        <ul class="check-list">
          <li>${C.icon('check', 'icon icon-sm icon-accent')}<span>Free, no-pressure estimates</span></li>
          <li>${C.icon('check', 'icon icon-sm icon-accent')}<span>Photos, a walkthrough or an inspection report all help</span></li>
        </ul>
      </div>
      <form id="home-quote-form" class="form quote-band-form" action="/api/contact" method="POST" novalidate>
        <div class="field">
          <label for="hq-name">Name <span class="req">*</span></label>
          <input type="text" id="hq-name" name="name" autocomplete="name" required>
        </div>
        <div class="form-row">
          <div class="field">
            <label for="hq-phone">Phone</label>
            <input type="tel" id="hq-phone" name="phone" autocomplete="tel">
          </div>
          <div class="field">
            <label for="hq-email">Email <span class="req">*</span></label>
            <input type="email" id="hq-email" name="email" autocomplete="email" required>
          </div>
        </div>
        <div class="field">
          <label for="hq-message">Property and project details <span class="req">*</span></label>
          <textarea id="hq-message" name="message" rows="3" required placeholder="e.g. 2-bed unit, tenant moves out the 30th: paint, drywall patching, new LVP in the kitchen, punch list."></textarea>
        </div>
        <!-- Honeypot anti-spam field: humans never see or fill this. -->
        <div class="hp" aria-hidden="true">
          <label for="hq-company">Company</label>
          <input type="text" id="hq-company" name="company" tabindex="-1" autocomplete="off">
        </div>
        <button type="submit" class="btn btn-accent btn-lg form-submit">Request my estimate</button>
        <p class="form-status" role="status" aria-live="polite"></p>
        ${C.smsConsentField('home')}
      </form>
    </div>
  </section>

  ${C.ctaBand('Have a unit turning over or a property to rehab?', 'Send the address and the timing, or call or text us, and we’ll take it from there.')}
  `;

  return {
    path: 'index.html',
    html: layout({
      title: `Rental Turnovers & Rehabs | ${site.name}`,
      description:
        'Rental turnovers and property rehabs for landlords, investors and property managers in Cleveland Heights, University Heights, South Euclid and Beachwood. Painting, flooring, drywall and finishing work.',
      path: '/',
      body,
      jsonLd,
      bodyClass: 'page-home',
    }),
  };
};

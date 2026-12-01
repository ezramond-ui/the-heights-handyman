/** Reusable UI sections, inline SVG icons, and JSON-LD schema builders. */
const { esc, site } = require('./layout');
const { categories } = require('../data/services');
// Derived from the location pages (not site.serviceCities, which is only the
// short headline list) so adding an area page automatically widens both our
// structured-data footprint and the service-area wording in body copy.
const {
  areaServedSchema: AREA_SERVED,
  areaPhrase: AREA_PHRASE,
} = require('../data/locations');

/* ───────────────────────── Inline SVG icons ───────────────────────── */
// Trade icons for the service tiles + a few generic UI icons. All are drawn
// on a 24×24 grid with `stroke="currentColor"` and no fill.
const icons = {
  // Trades
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  panel: '<rect x="3.5" y="4.5" width="17" height="15" rx="1"/><path d="M9 4.5v15M15 4.5v15"/>',
  roller: '<rect x="4" y="4" width="12" height="6" rx="1"/><path d="M16 7h3.5a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1H12"/><path d="M12 12.5V15a1 1 0 0 1-1 1h-1v5"/>',
  tile: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
  brick: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 12h18M10 5v7M17 5v7M6 12v7M13.5 12v7"/>',
  saw: '<path d="M13.5 8.5 4.9 17.1a1.9 1.9 0 0 0 0 2.7 1.9 1.9 0 0 0 2.7 0L16.2 11"/><path d="M11.8 6.8l5.4 5.4 3-3a2.4 2.4 0 0 0 0-3.4l-2-2a2.4 2.4 0 0 0-3.4 0z"/>',
  plank: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 9.7h18M3 14.3h18M9 5v4.7M15 9.7v4.6M6 14.3V19M13 14.3V19"/>',
  wrench: '<path d="M14.5 4.5a4 4 0 0 0-4.9 5.2L3 16.3V21h4.7l6.6-6.6a4 4 0 0 0 5.2-4.9l-2.7 2.7-2.8-.8-.8-2.8z"/>',
  // General UI
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2H9z"/><path d="M8.5 12.5l2.5 2.5 4.5-4.5"/>',
  home: '<path d="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10"/>',
  shield: '<path d="M12 2l8 3v6c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5l8-3Z"/><path d="M9 12l2 2 4-4"/>',
  spark: '<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8a8 8 0 0 0 8 8h2a6 6 0 0 0 6-6v-3a2 2 0 0 0-4 0"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2Z"/>',
  pin: '<path d="M12 22s8-7 8-12a8 8 0 1 0-16 0c0 5 8 12 8 12Z"/><circle cx="12" cy="10" r="3"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  star: '<path d="M12 2l3 7 7 .5-5.5 4.5 2 7L12 17l-6.5 4 2-7L2 9.5 9 9z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  broom: '<path d="M19 4 9 14M4 20s1-4 3.5-6.5S14 10 14 10l0 0s-1 4-3.5 6.5S4 20 4 20Z"/><path d="M12 12l3 3"/>',
};

function icon(name, cls = 'icon') {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.wrench}</svg>`;
}

/* ─────────────────────── Call-to-action helpers ───────────────────── */

// Small reassurance line shown beneath a primary CTA.
function ctaNote(text) {
  return `<p class="cta-note">${esc(text || site.ctaNote)}</p>`;
}

// The primary tap-to-call button — large, matching the flyer's "Call or Text"
// treatment. `variant` controls styling on light vs. dark backgrounds.
function callButton({ variant = 'accent' } = {}) {
  const cls = variant === 'ghost' ? 'btn btn-ghost btn-lg' : 'btn btn-call btn-lg';
  return `<a class="${cls}" href="tel:${site.phoneHref}">${icon('phone', 'icon icon-sm')} Call or text us</a>`;
}

// Small "or text us" link for phones. The call buttons are tel: links, which
// only ever dial; this opens the messaging app with the same number.
function textLink(cls = 'text-link') {
  return `<a class="${cls}" href="sms:${site.smsHref}">Prefer to text? ${esc(site.phone)}</a>`;
}

// SMS opt-in disclosure shown directly beneath any form that collects a
// phone number. Carriers / A2P 10DLC campaign review expect this consent
// language, with links to both legal pages, at the point of collection -
// not just buried in the footer.
function smsFinePrint() {
  return `<p class="form-fineprint">By submitting this form with your phone number, you consent to receive text messages from ${esc(site.name)} about your estimate and project. Message frequency varies. Message and data rates may apply. Reply <strong>STOP</strong> to opt out, <strong>HELP</strong> for help. We never sell or share your information for marketing - see our <a href="/privacy">Privacy Policy</a> and <a href="/terms">Terms of Service</a>.</p>`;
}

// Explicit SMS opt-in control (not just fine print) - a real Yes/No choice
// the contact can check, matching the disclosure + checkbox pattern carriers
// require for "opt-in via a website form" 10DLC campaigns. `idPrefix` keeps
// radio input ids unique when this appears more than once on a page.
function smsConsentField(idPrefix = 'sms') {
  return `
  <fieldset class="sms-consent">
    <legend>${esc(site.name)} would like your consent to send informational text message communications from ${esc(site.phone)} to your mobile number listed above, in response to your questions or to provide information relevant to your relationship with us.</legend>
    <p class="form-fineprint">Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply <strong>STOP</strong> to unsubscribe at any time. Reply <strong>HELP</strong> for assistance. We do not share your mobile opt-in information with anyone. See our <a href="/privacy">Privacy Policy</a> and <a href="/terms">Terms of Service</a> for more information.</p>
    <label class="consent-option"><input type="radio" id="${idPrefix}-consent-yes" name="smsConsent" value="yes"> Yes, I consent to receive informational messages from ${esc(site.name)}</label>
    <label class="consent-option"><input type="radio" id="${idPrefix}-consent-no" name="smsConsent" value="no"> No, I do not want to receive any text messages from ${esc(site.name)}</label>
  </fieldset>`;
}

// A repeated "Get a Free Estimate" + call block. Used across pages.
function estimateCta({ heading, sub, center = true, label = site.primaryCta.label } = {}) {
  return `<div class="estimate-cta${center ? ' center' : ''}">
    ${heading ? `<h2 class="estimate-cta-h">${esc(heading)}</h2>` : ''}
    ${sub ? `<p class="estimate-cta-sub">${esc(sub)}</p>` : ''}
    <div class="cta-actions${center ? ' cta-actions-center' : ''}">
      <a class="btn btn-accent btn-lg" href="/contact">${esc(label)}</a>
      ${callButton()}
    </div>
    ${ctaNote()}
  </div>`;
}

// Final call-to-action band (navy).
function ctaBand(heading, sub, { label = site.primaryCta.label } = {}) {
  return `<section class="cta-band" aria-labelledby="cta-h">
    <div class="container cta-inner">
      <div>
        <h2 id="cta-h">${esc(heading)}</h2>
        <p>${esc(sub)}</p>
      </div>
      <div class="cta-actions">
        <a class="btn btn-accent btn-lg" href="/contact">${esc(label)}</a>
        ${callButton({ variant: 'ghost' })}
        <p class="cta-note cta-note-band">${esc(site.ctaNote)}</p>
      </div>
    </div>
  </section>`;
}

/* ─────────────────────── Service (trade) tiles ────────────────────── */

// Minimal trade tiles: circular icon badge, bold label, thin gold underline.
// Each links to the matching anchor on the Services page.
function serviceTiles() {
  const tiles = categories
    .map(
      (c) => `<a class="tile" href="/services#${c.id}">
        <span class="tile-badge">${icon(c.icon, 'icon icon-lg')}</span>
        <span class="tile-label">${esc(c.name)}</span>
      </a>`
    )
    .join('');
  return `<div class="tile-grid">${tiles}</div>`;
}

// Detailed trade cards (icon badge + label + one line), each with an id anchor
// so tiles on other pages can deep-link to it. Used on the Services page.
function serviceDetail() {
  return categories
    .map(
      (c) => `<article class="trade-card" id="${c.id}">
        <span class="tile-badge">${icon(c.icon, 'icon icon-lg')}</span>
        <h3>${esc(c.name)}</h3>
        <p>${esc(c.blurb)}</p>
      </article>`
    )
    .join('');
}

/* ─────────────────── Point-of-Sale violation banner ───────────────── */

// Navy POS banner. No longer used on the homepage (the site now leads with
// rental turnovers and rehabs); kept for the standalone /pos-violations page
// and any future reuse.
function posBanner() {
  return `<section class="pos-banner" aria-labelledby="pos-banner-h">
    <div class="container pos-banner-inner">
      <div class="pos-banner-copy">
        <span class="eyebrow">Point of Sale (POS) violations</span>
        <h2 id="pos-banner-h">Specializing in Point of Sale Violations</h2>
        <p class="pos-banner-lead">Failed your inspection? We’ll get you to closing — <strong>fast</strong>. We repair the exact items city inspectors flag across ${esc(AREA_PHRASE)}.</p>
        <div class="pos-banner-actions">
          <a class="btn btn-accent btn-lg" href="/pos-violations">POS violation repairs</a>
          ${callButton({ variant: 'ghost' })}
        </div>
      </div>
      <figure class="pos-banner-media">
        <img src="/images/pos-tools.jpg" width="1000" height="760"
             alt="Drill, hammer and supplies staged indoors for point of sale violation repairs before a city inspection" loading="lazy" decoding="async">
      </figure>
    </div>
  </section>`;
}

/* ─────────────────── Turnover + rehab project section ─────────────── */

// Navy band that replaced the POS banner on the homepage. Same visual
// treatment (pos-banner classes) so the design system is unchanged.
// Copy deliberately avoids promising crew size, turnaround times, single
// invoices, or full gut-rehab capability (none of those are confirmed).
function projectsBanner() {
  return `<section class="pos-banner" aria-labelledby="projects-h">
    <div class="container pos-banner-inner">
      <div class="pos-banner-copy">
        <span class="eyebrow">Turnovers &amp; rehabs</span>
        <h2 id="projects-h">Built around the whole project</h2>
        <p class="pos-banner-lead"><strong>Rental turnovers:</strong> the paint, patching, flooring, repairs and punch list that get a vacant unit ready for the next tenant.</p>
        <p class="pos-banner-lead"><strong>Property rehabs:</strong> renovation work between tenants or before a sale, scoped from a walkthrough so you know what is included before work starts.</p>
        <div class="pos-banner-actions">
          <a class="btn btn-accent btn-lg" href="/rental-turnovers">Rental turnovers</a>
          <a class="btn btn-ghost btn-lg" href="/property-managers">For property managers</a>
        </div>
      </div>
      <figure class="pos-banner-media">
        <img src="/images/pos-tools.jpg" width="1000" height="760"
             alt="Drill, hammer and supplies staged indoors" loading="lazy" decoding="async">
      </figure>
    </div>
  </section>`;
}

// Who the work is for: three audience cards (reuses diff-card styles).
function audienceCards() {
  const items = [
    { icon: 'home', t: 'Landlords', d: 'Get a unit ready for the next tenant without lining up separate trades for every item on the list.' },
    { icon: 'clipboard', t: 'Investors', d: 'Rehab work on properties you plan to rent or sell, scoped and priced before anything starts.' },
    { icon: 'shield', t: 'Property managers', d: 'A contractor for turns and rehabs across the properties you manage, with updates you can pass to owners.' },
  ];
  return `<section class="section diff-section" aria-labelledby="who-h">
    <div class="container">
      <div class="section-head center">
        <span class="eyebrow">Who we work with</span>
        <h2 id="who-h">For landlords, investors and property managers</h2>
      </div>
      <div class="diff-grid">${items
        .map(
          (i) => `<div class="diff-card">
        ${icon(i.icon, 'icon icon-lg icon-accent')}
        <h3>${i.t}</h3>
        <p>${i.d}</p>
      </div>`
        )
        .join('')}</div>
    </div>
  </section>`;
}

/* ───────────────────────── Shared sections ────────────────────────── */

// The three-part promise — echoes the tagline.
function differentiator() {
  const points = [
    { icon: 'check', title: 'Done right', text: 'Durable, code-compliant work that holds up from one tenant to the next. No shortcuts.' },
    { icon: 'broom', title: 'Done clean', text: 'We protect floors and finishes and leave the unit ready to show.' },
    { icon: 'clock', title: 'Done on time', text: 'We show up when we say we will and plan the work around your move-out, move-in or listing date.' },
  ];
  const cards = points
    .map(
      (p) => `<div class="diff-card">
        ${icon(p.icon, 'icon icon-lg icon-accent')}
        <h3>${p.title}</h3>
        <p>${p.text}</p>
      </div>`
    )
    .join('');
  return `<section class="section diff-section" aria-labelledby="diff-h">
    <div class="container">
      <div class="section-head center">
        <span class="eyebrow">Why owners call us</span>
        <h2 id="diff-h">Done right. Done clean. Done on time.</h2>
      </div>
      <div class="diff-grid">${cards}</div>
    </div>
  </section>`;
}

// Trust badges row — Licensed, Insured, Bonded.
function trustRow() {
  const items = [
    { icon: 'shield', t: 'Licensed', d: 'Professional, code-compliant work' },
    { icon: 'check', t: 'Insured', d: 'Fully covered, start to finish' },
    { icon: 'star', t: 'Bonded', d: 'Protected and accountable work' },
  ];
  return `<section class="trust-row" aria-label="Licensed, insured, and bonded">
    <div class="container trust-grid">
      ${items
        .map(
          (i) => `<div class="trust-item">${icon(i.icon, 'icon icon-accent')}<div><strong>${i.t}</strong><span>${i.d}</span></div></div>`
        )
        .join('')}
    </div>
  </section>`;
}

// How it works — short handyman process.
function processSteps() {
  const steps = [
    { n: '01', t: 'Send the property', d: 'Address, timing, and what needs doing. Photos or a walkthrough help.' },
    { n: '02', t: 'Get a clear scope', d: 'An itemized estimate for the project, so you know the cost before work starts.' },
    { n: '03', t: 'We do the work', d: 'Clean, code-compliant work, scheduled around your vacancy or listing date.' },
    { n: '04', t: 'Ready to rent or list', d: 'We finish the punch list and leave the property clean.' },
  ];
  const items = steps
    .map(
      (s) => `<li class="step">
      <span class="step-num">${s.n}</span>
      <h3>${s.t}</h3>
      <p>${s.d}</p>
    </li>`
    )
    .join('');
  return `<section class="section" aria-labelledby="process-h">
    <div class="container">
      <div class="section-head center">
        <span class="eyebrow">How it works</span>
        <h2 id="process-h">From walkthrough to finished unit</h2>
      </div>
      <ol class="steps">${items}</ol>
    </div>
  </section>`;
}

/* ──────────────────────── JSON-LD schema builders ─────────────────── */

function jsonLdScript(obj) {
  return `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;
}

// The services we advertise, reused in schema descriptions.
const SERVICE_SUMMARY =
  'Rental turnovers and property rehabs for landlords, investors, and property managers: painting, flooring, drywall, carpentry, tile, masonry, electrical fixtures, and punch lists.';

function localBusinessSchema(extra = {}) {
  // Link the business entity to its profiles elsewhere (Google Business
  // Profile etc.) so search engines connect them as one business.
  const sameAs = [site.social.google, site.social.facebook, site.social.instagram].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': site.url + '/#business',
    name: site.name,
    legalName: site.legalName,
    slogan: site.tagline,
    description: SERVICE_SUMMARY,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    foundingDate: site.founded,
    image: site.url + site.ogImage,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.address.latitude,
      longitude: site.address.longitude,
    },
    areaServed: AREA_SERVED,
    openingHoursSpecification: site.hoursSchema.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    ...(sameAs.length ? { sameAs } : {}),
    ...extra,
  };
}

/**
 * A single review rendered as a pull quote, for featuring one testimonial
 * on a topic page. Distinct from the cards on /reviews: bigger type, one
 * per page, sitting where a visitor is deciding whether to call.
 * Renders nothing when passed no review, so callers can stay unconditional.
 */
function reviewQuote(review, { link = true } = {}) {
  if (!review) return '';
  const R = require('../data/reviews');
  const stars = Array.from({ length: review.rating }, () =>
    icon('star', 'icon icon-sm star-on')
  ).join('');

  return `<figure class="review-quote">
    <span class="stars" role="img" aria-label="${review.rating} out of 5 stars">${stars}</span>
    <blockquote><p>${esc(review.text)}</p></blockquote>
    <figcaption>
      <span class="review-author">${esc(review.author)}</span>
      <span class="review-meta">${esc(review.date)} · via Google</span>
    </figcaption>
    ${link ? `<a class="review-quote-link" href="/reviews">Read all ${R.count} reviews →</a>` : ''}
  </figure>`;
}

function breadcrumbSchema(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: site.url + c.path,
    })),
  };
}

function breadcrumbTrail(crumbs) {
  const last = crumbs.length - 1;
  const items = crumbs
    .map((c, i) =>
      i === last
        ? `<li aria-current="page">${esc(c.name)}</li>`
        : `<li><a href="${c.path}">${esc(c.name)}</a></li>`
    )
    .join('');
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><div class="container"><ol>${items}</ol></div></nav>`;
}

module.exports = {
  icon,
  ctaNote,
  smsFinePrint,
  smsConsentField,
  callButton,
  textLink,
  estimateCta,
  ctaBand,
  serviceTiles,
  serviceDetail,
  posBanner,
  projectsBanner,
  audienceCards,
  differentiator,
  trustRow,
  processSteps,
  reviewQuote,
  jsonLdScript,
  SERVICE_SUMMARY,
  AREA_SERVED,
  AREA_PHRASE,
  localBusinessSchema,
  breadcrumbSchema,
  breadcrumbTrail,
};

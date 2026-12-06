// Shared static SEO route metadata for bootstrap + prerender.
// Preferred host is www (matches apex→www redirect, canonicals, sitemap, schema).
const SITE = "https://www.carenesthomehealth.in";

const PRIMARY = { pune: true, "pimpri-chinchwad": true };
const SERVICES = {
  "home-nursing": "Nursing Care at Home",
  "patient-care": "Patient Care at Home",
  "elder-care": "Elder Care at Home",
};
const CITIES = {
  pune: "Pune",
  "pimpri-chinchwad": "Pimpri-Chinchwad",
  mumbai: "Mumbai",
  "navi-mumbai": "Navi Mumbai",
  thane: "Thane",
  bengaluru: "Bengaluru",
  hyderabad: "Hyderabad",
  "delhi-ncr": "Delhi NCR",
  ranchi: "Ranchi",
  bhubaneswar: "Bhubaneswar",
  kolkata: "Kolkata",
  goa: "Goa",
};

const base = [
  {
    path: "/",
    file: "index.html",
    title: "24 Hour Home Care in Pune & PCMC · CareNest Home Health",
    description:
      "24 Hour Home Care in Pune and PCMC with Patient Care, Elder Care and Nursing Care at home. Call or WhatsApp CareNest for a free consult.",
    canonical: `${SITE}/`,
    robots: "index,follow",
    h1: "24 Hour Home Care in Pune",
    keywords: "24 hour home care Pune, 24 hour home care PCMC, patient care at home Pune, elder care at home Pune, nursing care at home Pune, CareNest Home Health",
  },
  {
    path: "/locations",
    file: "locations/index.html",
    title: "CareNest Locations — Pune Primary · CareNest Home Health",
    description:
      "Pune and Pimpri-Chinchwad (PCMC) are CareNest’s primary service areas. Browse city pages for Patient Care at Home, Elder Care at Home and Nursing Care at Home enquiries.",
    canonical: `${SITE}/locations`,
    robots: "index,follow",
    h1: "Care at home — Pune first.",
    keywords: "home healthcare Pune, home nursing Pune, elder care Pune, PCMC home care, CareNest locations",
    bodyHtml: `
<section id="seo-locations-hub" style="max-width:960px;margin:2rem auto;padding:1.5rem;font-family:system-ui,sans-serif;line-height:1.55;color:#0D3B66">
  <p><a href="/">CareNest Home Health</a> · Locations</p>
  <h1>Care at home — Pune first</h1>
  <p>CareNest focuses on Patient Care at Home, Elder Care at Home and Nursing Care at Home in Pune and Pimpri-Chinchwad (PCMC), including 24 Hour Home Care options. Other city pages remain for enquiries.</p>
  <h2>Cities</h2>
  <ul>
    <li><a href="/locations/pune">Home healthcare in Pune</a> (primary)</li>
    <li><a href="/locations/pimpri-chinchwad">Home healthcare in Pimpri-Chinchwad (PCMC)</a></li>
    <li><a href="/locations/mumbai">Home healthcare in Mumbai</a></li>
  </ul>
  <p>Call <a href="tel:+919325702704">+91 9325702704</a> or <a href="/contact">contact us</a>.</p>
</section>`,
  },
  {
    path: "/services",
    file: "services/index.html",
    title: "Home Healthcare Services — Nursing, Patient & Elder Care · CareNest Home Health",
    description:
      "Explore CareNest’s three primary services: Patient Care at Home, Elder Care at Home, and Nursing Care at Home in Pune and PCMC, including 24 Hour Home Care options.",
    canonical: `${SITE}/services`,
    robots: "index,follow",
    h1: "Three primary care services.",
  },
  {
    path: "/about",
    file: "about/index.html",
    title: "About CareNest Home Health",
    description:
      "Founded by Riya Shaikh, CareNest brings Patient Care at Home, Elder Care at Home and Nursing Care at Home to families in Pune and PCMC — with dignity and clear coordination.",
    canonical: `${SITE}/about`,
    robots: "index,follow",
    h1: "CareNest brings skilled care into the home.",
  },
  {
    path: "/contact",
    file: "contact/index.html",
    title: "Contact CareNest Home Health",
    description:
      "Call, WhatsApp or message CareNest for Patient Care at Home, Elder Care at Home and Nursing Care at Home in Pune and PCMC.",
    canonical: `${SITE}/contact`,
    robots: "index,follow",
    h1: "A care coordinator is one call away.",
  },
  {
    path: "/faq",
    file: "faq/index.html",
    title: "Home Healthcare FAQ · CareNest Home Health",
    description:
      "Answers about CareNest nursing, patient care, elder care, 24 Hour Home Care and how care starts in Pune and PCMC.",
    canonical: `${SITE}/faq`,
    robots: "index,follow",
    h1: "Common questions.",
  },
];

const serviceRoutes = Object.entries(SERVICES).map(([slug, name]) => ({
  path: `/services/${slug}`,
  file: `services/${slug}/index.html`,
  title: `${name} in Pune · CareNest Home Health`,
  description: `${name} in Pune and PCMC by CareNest. Call or WhatsApp CareNest for a free consult.`,
  canonical: `${SITE}/services/${slug}`,
  robots: "index,follow",
  h1: name,
  bodyHtml: `
<section id="seo-${slug}" style="max-width:960px;margin:2rem auto;padding:1.5rem;font-family:system-ui,sans-serif;line-height:1.55;color:#0D3B66">
  <p><a href="/">CareNest Home Health</a> · <a href="/services">Services</a></p>
  <h1>${name}</h1>
  <p>${name} for families in Pune and Pimpri-Chinchwad (PCMC). Call or WhatsApp CareNest for a free consult.</p>
  <p><a href="/locations/pune/${slug}">${name} in Pune</a> · <a href="/locations/pimpri-chinchwad/${slug}">${name} in Pimpri-Chinchwad</a></p>
  <p>Call <a href="tel:+919325702704">+91 9325702704</a> or <a href="https://wa.me/919325702704">WhatsApp CareNest</a>.</p>
</section>`,
}));

const locationRoutes = Object.entries(CITIES).map(([slug, name]) => {
  const robots = PRIMARY[slug] ? "index,follow" : "noindex,follow";
  return {
    path: `/locations/${slug}`,
    file: `locations/${slug}/index.html`,
    title: `Home Healthcare in ${name} · CareNest Home Health`,
    description: `Home healthcare in ${name} — Patient Care, Elder Care and Nursing Care at home. Call or WhatsApp CareNest for a free consult.`,
    canonical: `${SITE}/locations/${slug}`,
    robots,
    h1: `Home Healthcare in ${name}`,
    bodyHtml: `
<section id="seo-loc-${slug}" style="max-width:960px;margin:2rem auto;padding:1.5rem;font-family:system-ui,sans-serif;line-height:1.55;color:#0D3B66">
  <p><a href="/">CareNest Home Health</a> · <a href="/locations">Locations</a></p>
  <h1>Home Healthcare in ${name}</h1>
  <p>Patient Care at Home, Elder Care at Home and Nursing Care at Home. Call or WhatsApp CareNest for a free consult.</p>
  <p>Call <a href="tel:+919325702704">+91 9325702704</a> or <a href="https://wa.me/919325702704">WhatsApp CareNest</a>.</p>
</section>`,
  };
});


const blogRoutes = [
  {
    path: "/blog",
    file: "blog/index.html",
    title: "Home Healthcare Guides for Pune & PCMC · CareNest Home Health",
    description: "Practical guides on nursing care, patient care, elder care and home healthcare costs in Pune and Pimpri-Chinchwad.",
    canonical: `${SITE}/blog`,
    robots: "index,follow",
    h1: "Home healthcare guides",
    bodyHtml: `
<section style="max-width:960px;margin:2rem auto;padding:1.5rem;font-family:system-ui,sans-serif;line-height:1.55;color:#0D3B66">
  <h1>Home healthcare guides</h1>
  <p>Practical notes for families arranging Nursing Care, Patient Care or Elder Care at home in Pune and PCMC.</p>
  <ul>
    <li><a href="/blog/nursing-care-at-home-in-pune">Nursing Care at Home in Pune: What Families Should Know</a></li>
    <li><a href="/blog/cost-of-home-healthcare-in-pune">Cost of Home Healthcare in Pune and PCMC</a></li>
    <li><a href="/blog/bedridden-patient-care-at-home">Bedridden Patient Care at Home in Pune</a></li>
    <li><a href="/blog/care-after-hospital-discharge-pune">Home Care After Hospital Discharge in Pune</a></li>
  </ul>
  <p>Call <a href="tel:+919325702704">+91 9325702704</a> or <a href="https://wa.me/919325702704">WhatsApp CareNest</a>.</p>
</section>`,
  },
  {
    path: "/blog/nursing-care-at-home-in-pune",
    file: "blog/nursing-care-at-home-in-pune/index.html",
    title: "Nursing Care at Home in Pune: What Families Should Know · CareNest Home Health",
    description: "What nursing care at home in Pune includes, when families need an RN, and how CareNest coordinates care in Pune and PCMC.",
    canonical: `${SITE}/blog/nursing-care-at-home-in-pune`,
    robots: "index,follow",
    h1: "Nursing Care at Home in Pune: What Families Should Know",
    schema: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Nursing Care at Home in Pune: What Families Should Know",
      description: "What nursing care at home in Pune includes, when families need an RN, and how CareNest coordinates care in Pune and PCMC.",
      datePublished: "2026-12-06",
      author: { "@type": "Organization", name: "CareNest Home Health" },
      publisher: { "@type": "Organization", name: "CareNest Home Health", url: SITE },
      mainEntityOfPage: `${SITE}/blog/nursing-care-at-home-in-pune`,
    },
    bodyHtml: `
<article style="max-width:960px;margin:2rem auto;padding:1.5rem;font-family:system-ui,sans-serif;line-height:1.55;color:#0D3B66">
  <h1>Nursing Care at Home in Pune: What Families Should Know</h1>
  <p>Families in Pune and Pimpri-Chinchwad often look for nursing care at home after a hospital stay, for wound care, injections, or when a doctor has advised clinical support outside a hospital.</p>
  <p>Nursing Care at Home is clinical support by trained nurses. It is different from general attendant help or elder companionship. Typical tasks can include wound care, injections, vitals monitoring and medication support as advised by the treating doctor.</p>
  <p>CareNest coordinates Nursing Care at Home for families in Pune and PCMC. A care coordinator confirms the patient's needs, the skill level required, and whether continuous cover is appropriate.</p>
  <p>Choose nursing care when clinical skills are required. If the main need is daily living help or companionship, Patient Care or Elder Care may be a better fit. If you are unsure, call or WhatsApp CareNest for a free consult.</p>
  <h2>Common questions</h2>
  <h3>Is home nursing the same as a hospital nurse?</h3>
  <p>Home nursing supports clinical tasks at home under the treating doctor's advice. It does not replace hospital emergency care or a doctor's diagnosis.</p>
  <h3>How quickly can nursing start in Pune?</h3>
  <p>For most services CareNest aims to deploy within 4–8 hours of confirmation in Pune and PCMC. Timing is confirmed after assessment.</p>
  <p><a href="/services/home-nursing">Nursing Care at Home</a></p>
  <p>Call <a href="tel:+919325702704">+91 9325702704</a> or <a href="https://wa.me/919325702704">WhatsApp CareNest</a>.</p>
</article>`,
  },
  {
    path: "/blog/cost-of-home-healthcare-in-pune",
    file: "blog/cost-of-home-healthcare-in-pune/index.html",
    title: "Cost of Home Healthcare in Pune and PCMC · CareNest Home Health",
    description: "Indicative costs for nursing, patient care and elder care at home in Pune. Final plans depend on skill level and hours.",
    canonical: `${SITE}/blog/cost-of-home-healthcare-in-pune`,
    robots: "index,follow",
    h1: "Cost of Home Healthcare in Pune and PCMC",
    schema: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Cost of Home Healthcare in Pune and PCMC",
      description: "Indicative costs for nursing, patient care and elder care at home in Pune. Final plans depend on skill level and hours.",
      datePublished: "2026-12-06",
      author: { "@type": "Organization", name: "CareNest Home Health" },
      publisher: { "@type": "Organization", name: "CareNest Home Health", url: SITE },
      mainEntityOfPage: `${SITE}/blog/cost-of-home-healthcare-in-pune`,
    },
    bodyHtml: `
<article style="max-width:960px;margin:2rem auto;padding:1.5rem;font-family:system-ui,sans-serif;line-height:1.55;color:#0D3B66">
  <h1>Cost of Home Healthcare in Pune and PCMC</h1>
  <p>Cost is one of the first questions families ask about home healthcare in Pune. CareNest shares a personalised plan after a free consult. Pricing depends on skill level, hours and clinical complexity.</p>
  <p>Indicative rates shown on CareNest service pages are starting ranges only. Nursing Care is typically higher than attendant-style Patient Care or Elder Care because it requires clinical nursing skills.</p>
  <p>A 24 Hour Home Care plan costs more than a short daily visit because it covers continuous presence. The right plan is the one that matches the patient's condition, not the cheapest option.</p>
  <p>Ask for a written plan that states what is included, what is excluded, and how family updates work. Call or WhatsApp CareNest to discuss a plan for Pune or PCMC.</p>
  <h2>Common questions</h2>
  <h3>Are the rates on the website final?</h3>
  <p>No. Rates on service pages are indicative. The final plan depends on the patient's needs and the hours agreed.</p>
  <h3>Do you work with insurance?</h3>
  <p>CareNest provides invoices and claim-ready documentation and coordinates with major insurers on cashless or reimbursement plans where applicable.</p>
  <p><a href="/services">Home healthcare services</a></p>
  <p>Call <a href="tel:+919325702704">+91 9325702704</a> or <a href="https://wa.me/919325702704">WhatsApp CareNest</a>.</p>
</article>`,
  },
  {
    path: "/blog/bedridden-patient-care-at-home",
    file: "blog/bedridden-patient-care-at-home/index.html",
    title: "Bedridden Patient Care at Home in Pune · CareNest Home Health",
    description: "How bedridden patient care at home works in Pune and PCMC, including personal support, positioning and family coordination.",
    canonical: `${SITE}/blog/bedridden-patient-care-at-home`,
    robots: "index,follow",
    h1: "Bedridden Patient Care at Home in Pune",
    schema: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Bedridden Patient Care at Home in Pune",
      description: "How bedridden patient care at home works in Pune and PCMC, including personal support, positioning and family coordination.",
      datePublished: "2026-12-06",
      author: { "@type": "Organization", name: "CareNest Home Health" },
      publisher: { "@type": "Organization", name: "CareNest Home Health", url: SITE },
      mainEntityOfPage: `${SITE}/blog/bedridden-patient-care-at-home`,
    },
    bodyHtml: `
<article style="max-width:960px;margin:2rem auto;padding:1.5rem;font-family:system-ui,sans-serif;line-height:1.55;color:#0D3B66">
  <h1>Bedridden Patient Care at Home in Pune</h1>
  <p>Bedridden patient care at home helps families manage daily personal support when a person cannot move independently. This often includes hygiene assistance, positioning, mobility support and medication reminders.</p>
  <p>At CareNest this sits under Patient Care at Home. If the patient also needs clinical nursing such as wound care or injections, a Nursing Care plan can be arranged alongside or instead.</p>
  <p>Families in Pune and PCMC should confirm who will be on site, how updates are shared, and what happens overnight if continuous care is required.</p>
  <p>A free consult helps match the right skill level. Call or WhatsApp CareNest to discuss bedridden or post-hospital support.</p>
  <h2>Common questions</h2>
  <h3>Is bedridden care the same as nursing?</h3>
  <p>Not always. Personal support is Patient Care. Clinical tasks by an RN are Nursing Care. Some families need both.</p>
  <h3>Can care be continuous?</h3>
  <p>Yes. Continuous or 24 Hour Home Care can be arranged when the family needs round-the-clock presence.</p>
  <p><a href="/services/patient-care">Patient Care at Home</a></p>
  <p>Call <a href="tel:+919325702704">+91 9325702704</a> or <a href="https://wa.me/919325702704">WhatsApp CareNest</a>.</p>
</article>`,
  },
  {
    path: "/blog/care-after-hospital-discharge-pune",
    file: "blog/care-after-hospital-discharge-pune/index.html",
    title: "Home Care After Hospital Discharge in Pune · CareNest Home Health",
    description: "What to arrange after hospital discharge in Pune: nursing, patient care, and how CareNest coordinates the first days at home.",
    canonical: `${SITE}/blog/care-after-hospital-discharge-pune`,
    robots: "index,follow",
    h1: "Home Care After Hospital Discharge in Pune",
    schema: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Home Care After Hospital Discharge in Pune",
      description: "What to arrange after hospital discharge in Pune: nursing, patient care, and how CareNest coordinates the first days at home.",
      datePublished: "2026-12-06",
      author: { "@type": "Organization", name: "CareNest Home Health" },
      publisher: { "@type": "Organization", name: "CareNest Home Health", url: SITE },
      mainEntityOfPage: `${SITE}/blog/care-after-hospital-discharge-pune`,
    },
    bodyHtml: `
<article style="max-width:960px;margin:2rem auto;padding:1.5rem;font-family:system-ui,sans-serif;line-height:1.55;color:#0D3B66">
  <h1>Home Care After Hospital Discharge in Pune</h1>
  <p>The first days after hospital discharge are often the hardest for families in Pune. Medication timing, wound care, mobility and night support can all change at once.</p>
  <p>A useful discharge plan names the treating doctor's advice, the skill level needed at home, and who the family should call if the condition changes.</p>
  <p>CareNest can coordinate Nursing Care, Patient Care or Elder Care depending on that advice. We do not replace the hospital or the treating doctor.</p>
  <p>If you have a discharge summary, share the key needs on a call or WhatsApp. A coordinator will recommend the matching CareNest service for Pune or PCMC.</p>
  <h2>Common questions</h2>
  <h3>Can care start the day of discharge?</h3>
  <p>Often yes, if the need is confirmed in time. Urgent cases are prioritised, and timing is confirmed after assessment.</p>
  <h3>What should we share on the first call?</h3>
  <p>The patient's condition, doctor's advice, preferred timing, and whether continuous cover is needed.</p>
  <p><a href="/services/home-nursing">Nursing Care at Home</a></p>
  <p>Call <a href="tel:+919325702704">+91 9325702704</a> or <a href="https://wa.me/919325702704">WhatsApp CareNest</a>.</p>
</article>`,
  },
];

const ROUTES = [...base, ...serviceRoutes, ...locationRoutes, ...blogRoutes];

module.exports = { SITE, ROUTES };

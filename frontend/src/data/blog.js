/** CareNest blog posts — original, review-before-publish content. */
export const BLOG_POSTS = [
  {
    slug: "nursing-care-at-home-in-pune",
    title: "Nursing Care at Home in Pune: What Families Should Know",
    description: "What nursing care at home in Pune includes, when families need an RN, and how CareNest coordinates care in Pune and PCMC.",
    date: "2026-12-06",
    category: "Nursing Care",
    servicePath: "/services/home-nursing",
    keywords: "nursing care at home Pune, home nursing Pune, RN at home Pune",
    paragraphs: [
      "Families in Pune and Pimpri-Chinchwad often look for nursing care at home after a hospital stay, for wound care, injections, or when a doctor has advised clinical support outside a hospital.",
      "Nursing Care at Home is clinical support by trained nurses. It is different from general attendant help or elder companionship. Typical tasks can include wound care, injections, vitals monitoring and medication support as advised by the treating doctor.",
      "CareNest coordinates Nursing Care at Home for families in Pune and PCMC. A care coordinator confirms the patient's needs, the skill level required, and whether continuous cover is appropriate.",
      "Choose nursing care when clinical skills are required. If the main need is daily living help or companionship, Patient Care or Elder Care may be a better fit. If you are unsure, call or WhatsApp CareNest for a free consult.",
    ],
    faqs: [
      { q: "Is home nursing the same as a hospital nurse?", a: "Home nursing supports clinical tasks at home under the treating doctor's advice. It does not replace hospital emergency care or a doctor's diagnosis." },
      { q: "How quickly can nursing start in Pune?", a: "For most services CareNest aims to deploy within 4–8 hours of confirmation in Pune and PCMC. Timing is confirmed after assessment." },
    ],
  },
  {
    slug: "cost-of-home-healthcare-in-pune",
    title: "Cost of Home Healthcare in Pune and PCMC",
    description: "Indicative costs for nursing, patient care and elder care at home in Pune. Final plans depend on skill level and hours.",
    date: "2026-12-06",
    category: "Guides",
    servicePath: "/services",
    keywords: "home healthcare cost Pune, nursing care cost Pune, elder care cost PCMC",
    paragraphs: [
      "Cost is one of the first questions families ask about home healthcare in Pune. CareNest shares a personalised plan after a free consult. Pricing depends on skill level, hours and clinical complexity.",
      "Indicative rates shown on CareNest service pages are starting ranges only. Nursing Care is typically higher than attendant-style Patient Care or Elder Care because it requires clinical nursing skills.",
      "A 24 Hour Home Care plan costs more than a short daily visit because it covers continuous presence. The right plan is the one that matches the patient's condition, not the cheapest option.",
      "Ask for a written plan that states what is included, what is excluded, and how family updates work. Call or WhatsApp CareNest to discuss a plan for Pune or PCMC.",
    ],
    faqs: [
      { q: "Are the rates on the website final?", a: "No. Rates on service pages are indicative. The final plan depends on the patient's needs and the hours agreed." },
      { q: "Do you work with insurance?", a: "CareNest provides invoices and claim-ready documentation and coordinates with major insurers on cashless or reimbursement plans where applicable." },
    ],
  },
  {
    slug: "bedridden-patient-care-at-home",
    title: "Bedridden Patient Care at Home in Pune",
    description: "How bedridden patient care at home works in Pune and PCMC, including personal support, positioning and family coordination.",
    date: "2026-12-06",
    category: "Patient Care",
    servicePath: "/services/patient-care",
    keywords: "bedridden patient care at home Pune, patient care at home Pune",
    paragraphs: [
      "Bedridden patient care at home helps families manage daily personal support when a person cannot move independently. This often includes hygiene assistance, positioning, mobility support and medication reminders.",
      "At CareNest this sits under Patient Care at Home. If the patient also needs clinical nursing such as wound care or injections, a Nursing Care plan can be arranged alongside or instead.",
      "Families in Pune and PCMC should confirm who will be on site, how updates are shared, and what happens overnight if continuous care is required.",
      "A free consult helps match the right skill level. Call or WhatsApp CareNest to discuss bedridden or post-hospital support.",
    ],
    faqs: [
      { q: "Is bedridden care the same as nursing?", a: "Not always. Personal support is Patient Care. Clinical tasks by an RN are Nursing Care. Some families need both." },
      { q: "Can care be continuous?", a: "Yes. Continuous or 24 Hour Home Care can be arranged when the family needs round-the-clock presence." },
    ],
  },
  {
    slug: "care-after-hospital-discharge-pune",
    title: "Home Care After Hospital Discharge in Pune",
    description: "What to arrange after hospital discharge in Pune: nursing, patient care, and how CareNest coordinates the first days at home.",
    date: "2026-12-06",
    category: "Recovery",
    servicePath: "/services/home-nursing",
    keywords: "post hospital care at home Pune, recovery care at home Pune",
    paragraphs: [
      "The first days after hospital discharge are often the hardest for families in Pune. Medication timing, wound care, mobility and night support can all change at once.",
      "A useful discharge plan names the treating doctor's advice, the skill level needed at home, and who the family should call if the condition changes.",
      "CareNest can coordinate Nursing Care, Patient Care or Elder Care depending on that advice. We do not replace the hospital or the treating doctor.",
      "If you have a discharge summary, share the key needs on a call or WhatsApp. A coordinator will recommend the matching CareNest service for Pune or PCMC.",
    ],
    faqs: [
      { q: "Can care start the day of discharge?", a: "Often yes, if the need is confirmed in time. Urgent cases are prioritised, and timing is confirmed after assessment." },
      { q: "What should we share on the first call?", a: "The patient's condition, doctor's advice, preferred timing, and whether continuous cover is needed." },
    ],
  },
];

export const getBlogPost = (slug) => BLOG_POSTS.find((p) => p.slug === slug);

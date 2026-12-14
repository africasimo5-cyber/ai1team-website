import JsonLd from "@/components/JsonLd";

const title = "AI1team for Creators | Turn Your Audience Into Income";
const description =
  "We partner with creators to design, build and launch digital products their audience wants to buy. No upfront fee. We only earn when you earn. Book a free call.";

// openGraph and twitter are set in full here: a child route replaces the root
// layout's objects rather than merging into them.
export const metadata = {
  // absolute: skip the root "%s | AI1team" title template
  title: { absolute: title },
  description,
  keywords: [
    "creator monetisation",
    "digital products for creators",
    "monetise your audience",
    "creator economy",
    "sell a course as a creator",
    "AI1team",
  ],
  alternates: { canonical: "https://ai1team.com/creators" },
  openGraph: {
    type: "website",
    url: "https://ai1team.com/creators",
    siteName: "AI1team",
    title,
    description,
    images: [{ url: "/og-creators.png", width: 1200, height: 630, alt: "AI1team for Creators" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-creators.png"],
  },
};

const faq = [
  ["Do I pay anything upfront?", "No. We work as partners, so we earn when your product earns. The terms are agreed with you openly before we build anything."],
  ["What is the monetisation plan?", "A short, personalised review of your audience, content and link page, with the kinds of products your audience is most likely to buy."],
  ["Will I lose control of my brand or audience?", "No. The product carries your name and your voice, and your audience stays yours."],
  ["How much of my time does it take?", "We keep your part focused: sharing what you know and approving the work. We handle the building, setup and launch mechanics."],
  ["I already sell something. Can you still help?", "Yes. We review your offer and the path your audience takes to it, then show where it is leaking sales."],
];

// Structured data. The FAQ text must stay identical to the FAQ on the page.
const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://ai1team.com/creators#webpage",
    url: "https://ai1team.com/creators",
    name: title,
    description,
    isPartOf: { "@type": "WebSite", name: "AI1team", url: "https://ai1team.com" },
    inLanguage: "en",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Creator monetisation partnership",
    serviceType: "Digital product design, build and launch for creators",
    provider: { "@type": "Organization", name: "AI1team", url: "https://ai1team.com" },
    description,
    url: "https://ai1team.com/creators",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://ai1team.com" },
      { "@type": "ListItem", position: 2, name: "Creators", item: "https://ai1team.com/creators" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

export default function CreatorsLayout({ children }) {
  return (
    <>
      {schema.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      {children}
    </>
  );
}

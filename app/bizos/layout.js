const title = "BizOS | Business Software for Nigerian SMEs";
const description =
  "BizOS is built for Nigerian business owners. Send invoices, track stock, run payroll with PAYE, and get bank ready financial reports. Start your 14 day free trial, no card needed.";

// openGraph and twitter are set in full here: a child route replaces the root
// layout's objects rather than merging into them, and the root ones describe
// the AI1team agency.
export const metadata = {
  // absolute: skip the root "%s | AI1team" title template
  title: { absolute: title },
  description,
  keywords: [
    "BizOS",
    "business software Nigeria",
    "invoicing software Nigeria",
    "PAYE payroll Nigeria",
    "VAT tracking Nigeria",
    "Nigeria Tax Act 2025",
    "SME accounting Nigeria",
  ],
  openGraph: {
    type: "website",
    url: "https://ai1team.com/bizos",
    siteName: "AI1team",
    title,
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "BizOS" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function BizOSLayout({ children }) {
  return children;
}

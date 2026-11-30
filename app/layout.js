import "./globals.css";
import "./styles/hud.css";
import "./styles/nav-footer.css";
import "./styles/controls.css";
import "./styles/brackets.css";
import "./styles/gate.css";
import "./styles/hero.css";
import "./styles/terminal.css";
import "./styles/portfolio.css";
import "./styles/detail.css";
import "./styles/roles.css";
import "./styles/story.css";
import "./styles/contact.css";
import "./styles/polish.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import HudFrame from "../components/HudFrame";
import SyncGate from "../components/SyncGate";
import { site } from "../lib/data";
import { SITE_URL } from "../lib/seo";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Pauloes Berhe — Technical Product Manager & Founder",
    template: "%s · Pauloes Berhe",
  },
  description:
    "Technical product manager with 12+ years shipping platform products, now founding Bitcoin ventures backed by Jack Dorsey's #startsmall and MIT DCI.",
  openGraph: {
    title: "Pauloes Berhe — Technical Product Manager & Founder",
    description:
      "12+ years shipping platform products. Founder chapter backed by #startsmall and MIT DCI. New York, NY.",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Pauloes Berhe — Technical Product Manager & Founder — pauloes.com",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pauloes Berhe — Technical Product Manager & Founder",
    description:
      "12+ years shipping platform products. Founder chapter backed by #startsmall and MIT DCI. New York, NY.",
    images: ["/og.png"],
  },
};

// Who the site is about, for Google's knowledge panel and site name.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Pauloes Berhe",
      alternateName: ["pauloes.com", "Pauloes"],
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Pauloes Berhe",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og.png`,
      jobTitle: "Technical Product Manager & Founder",
      description: "Technical product manager with 12+ years shipping platform products; Founder & Technical Lead at Btechs.",
      email: `mailto:${site.email}`,
      address: { "@type": "PostalAddress", addressLocality: "New York", addressRegion: "NY", addressCountry: "US" },
      worksFor: { "@type": "Organization", name: "Btechs", url: site.org },
      alumniOf: [{ "@type": "Organization", name: "Bloomberg LP" }, { "@type": "CollegeOrUniversity", name: "City University of Seattle" }],
      sameAs: [site.linkedin, site.github, site.org],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <SyncGate />
        <HudFrame />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

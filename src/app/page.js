import BusinessModel from "@/components/businessModel/BusinessModel";
import CtaBanner from "@/components/ctaBanner/CtaBanner";
import EnergyPlatforms from "@/components/energyPlatform/EnergyPlatforms";
import Hero from "@/components/hero/Hero";
import HomeBlogSection from "@/components/homeBlog/HomeBlogSection";
import InnovationShowcase from "@/components/innovation/InnovationShowcase";
import TrustSignals from "@/components/trustSignals/TrustSignals";
import GlobalNetwork from "@/components/globalNetwork/GlobalNetwork";
import Script from "next/script";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { blogPosts as localBlogPosts } from "@/data";
import { cleanGeoText } from "@/lib/seoSanitizer";

// Static
export const revalidate = 60;

export const metadata = {
  title: {
    absolute: "Solar Battery & Electric Scooter Manufacturer | JoyHand",
  },
  description: "Direct China OEM/ODM manufacturer of LiFePO4 solar batteries, electric scooters, hybrid inverters, solar panels, and power banks.",
  keywords: [
    "joyhand energy",
    "solar battery electric scooter manufacturer",
    "lifepo4 battery manufacturer china",
    "electric scooter manufacturer china",
    "electric motorcycle factory china",
    "electric dirt bike wholesale china",
    "commercial ess energy storage supplier",
    "hybrid solar inverter manufacturer",
    "portable power station odm manufacturer",
    "custom power bank oem supplier",
    "monocrystalline solar panel wholesale manufacturer"
  ],
  alternates: {
    canonical: 'https://www.joyhand.com/',
  },
  openGraph: {
    title: "Solar Battery & Electric Scooter Manufacturer | JoyHand",
    description: "Direct China OEM/ODM manufacturer of LiFePO4 solar batteries, electric scooters, hybrid inverters, solar panels, and power banks.",
    url: "https://www.joyhand.com/",
    siteName: "JoyHand",
    type: "website",
    images: [
      {
        url: "/homeImg/businessModelImage001.jpg", 
        width: 1200,
        height: 630,
        alt: "JoyHand ISO 9001:2015 Manufacturing Facility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Solar Battery & Electric Scooter Manufacturer | JoyHand",
    description: "Direct China OEM/ODM manufacturer of LiFePO4 solar batteries, electric scooters, hybrid inverters, solar panels, and power banks.",
    images: ["/homeImg/businessModelImage001.jpg"],
  }
};

async function getFeaturedBlogPosts() {
  let sanityPosts = [];
  try {
    const rawSanity = await client.fetch(`*[_type == "post" && !(_id in path("drafts.**"))] | order(coalesce(publishedAt, _createdAt) desc)[0...5] {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      mainImage,
      publishedAt,
      _createdAt,
      readTime,
      "category": categories[0]->title
    }`);

    sanityPosts = rawSanity.map((p) => ({
      id: p._id,
      title: cleanGeoText(p.title),
      slug: p.slug,
      excerpt: cleanGeoText(p.excerpt || ""),
      image: p.mainImage?.asset ? urlFor(p.mainImage).width(720).auto("format").quality(80).url() : "/images/placeholder.jpg",
      date: p.publishedAt || p._createdAt,
      readTime: p.readTime || "6 min read",
      category: cleanGeoText(p.category || "Energy Technology")
    }));
  } catch (error) {
    console.error("Failed to fetch blog posts from Sanity:", error);
  }

  const sanitySlugs = new Set(sanityPosts.map((p) => p.slug));
  const uniqueLocal = localBlogPosts.filter((p) => !sanitySlugs.has(p.slug));

  return [...sanityPosts, ...uniqueLocal].slice(0, 5);
}

export default async function Home() {
  const featuredPosts = await getFeaturedBlogPosts();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.joyhand.com/#organization",
        "name": "JoyHand Energy",
        "legalName": "Guangzhou Joyhand Energy Technology Co., Ltd.",
        "url": "https://www.joyhand.com",
        "logo": "https://www.joyhand.com/images/logos/joyhand-logo.png",
        "image": "https://www.joyhand.com/homeImg/businessModelImage001.jpg",
        "description": "Direct China OEM/ODM factory & wholesale supplier of LiFePO4 solar batteries, electric scooters & motorcycles, hybrid inverters, solar panels & custom power banks.",
        "email": "sales@joyhand.com",
        "foundingDate": "1998",
        "address": [
          {
            "@type": "PostalAddress",
            "streetAddress": "No. 7, Nansha District",
            "addressLocality": "Guangzhou",
            "addressRegion": "Guangdong",
            "postalCode": "511400",
            "addressCountry": "CN"
          },
          {
            "@type": "PostalAddress",
            "addressLocality": "Montgomery",
            "addressRegion": "AL",
            "addressCountry": "US"
          },
          {
            "@type": "PostalAddress",
            "addressLocality": "Melbourne",
            "addressRegion": "VIC",
            "addressCountry": "AU"
          },
          {
            "@type": "PostalAddress",
            "addressLocality": "Lagos",
            "addressCountry": "NG"
          }
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+86-186-0202-1144",
          "contactType": "wholesale sales",
          "email": "sales@joyhand.com",
          "availableLanguage": ["en", "zh"]
        },
        "sameAs": [
          "https://www.linkedin.com/in/joyhand-energy-022aa3451",
          "https://www.youtube.com/@joyhandenergy",
          "https://www.tiktok.com/@joyhandenergy",
          "https://www.facebook.com/joyhandenergy",
          "https://www.instagram.com/joyhandenergy/",
          "https://www.pinterest.com/joyhandenergy/"
        ],
        "knowsAbout": [
          "LiFePO4 Solar Battery Manufacturing",
          "Electric Scooter & Motorcycle OEM Manufacturing",
          "Custom Power Bank OEM & Private Label Manufacturing",
          "B2B Energy Storage Systems (ESS)",
          "Hybrid Solar Inverters",
          "Portable Power Stations & Monocrystalline Solar Panels",
          "Manufacturing to ISO 9001:2015 Standards",
          "Manufacturing to UL 1973, UL 2272, CE & UN38.3 Standards"
        ],
        "areaServed": [
          "Worldwide",
          "North America",
          "Europe",
          "Oceania",
          "Africa",
          "Asia",
          "Latin America"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://www.joyhand.com/#website",
        "name": "JoyHand",
        "alternateName": "JoyHand Energy",
        "url": "https://www.joyhand.com",
        "publisher": {
          "@id": "https://www.joyhand.com/#organization"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.joyhand.com/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What does JoyHand Energy manufacture at its Guangzhou factory?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "JoyHand Energy manufactures Grade-A LiFePO4 solar storage batteries, split-phase and off-grid hybrid solar inverters, portable power stations, foldable solar panels, electric scooters and motorcycles, custom OEM power banks, and commercial tech accessories across a 50,000 m² facility in Guangzhou, China."
            }
          },
          {
            "@type": "Question",
            "name": "What export and safety standards are JoyHand batteries and scooters engineered to meet?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "JoyHand production lines operate to ISO 9001:2015 standards, manufacturing solar storage systems and vehicles engineered for UL 1973, UL 2272, CE, IEC 62619, FCC Part 15, EEC/COC, and UN38.3 / MSDS dangerous-goods transport requirements."
            }
          },
          {
            "@type": "Question",
            "name": "Can B2B importers order private-label OEM branding and mixed containers?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. JoyHand supplies private-label OEM logos, custom packaging, CAN/RS485 inverter BMS protocol matching (Deye, Growatt, Victron), and 20GP/40HQ mixed-container consolidation with 20–30 day standard production lead times."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <TrustSignals />
      <BusinessModel />
      <InnovationShowcase />
      <EnergyPlatforms />
      <GlobalNetwork />
      <CtaBanner />
      <HomeBlogSection posts={featuredPosts} />
    </>
  );
}
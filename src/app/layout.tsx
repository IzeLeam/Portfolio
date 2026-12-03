import type { Metadata } from "next";
import { Figtree, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import SideBar from "./components/SideBar";
import MobileNav from "./components/MobileNav";
import Script from "next/script";

const siteUrl = "https://portfolio.lucaprc.fr";
const fullName = "Luca Pourceau";
const jobTitle = "Expert en Cybersécurité & Lead Développeur Indépendant";
const siteDescription = "Portfolio officiel de Luca Pourceau : cybersécurité, développement web, projets, expertise technique et veille sécurité.";
const siteKeywords = [
  "Luca Pourceau",
  "Cybersécurité",
  "Développeur full-stack",
  "Développeur indépendant",
  "Rennes"
];

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: "600", variable: "--font-cormorant" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${fullName} - Portfolio`,
    template: `%s | ${fullName}`
  },
  description: siteDescription,
  keywords: siteKeywords,
  authors: [{ name: fullName }],
  creator: fullName,
  publisher: fullName,
  alternates: {
    canonical: siteUrl
  },
  openGraph: {
    title: `${fullName} - Portfolio`,
    description: siteDescription,
    url: siteUrl,
    siteName: `${fullName} Portfolio`,
    locale: 'fr_FR',
    type: 'website'
  },
  category: 'technology',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: fullName,
    jobTitle: jobTitle,
    description: siteDescription,
    url: siteUrl,
    sameAs: [
      'https://github.com/IzeLeam',
      'https://www.linkedin.com/in/luca-pourceau'
    ],
    image: `${siteUrl}/pfp.png`,
    knowsAbout: [
      'Cybersecurity',
      'Web Development',
      'JavaScript',
      'Java',
      'C/C++',
      'Next.js',
      'Security Auditing'
    ]
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${fullName} Portfolio`,
    url: siteUrl
  };

  return (
    <html lang="fr">
      <head>
        <link rel="preload" as="image" href="/pfp.png" />
        <meta name="theme-color" content="#16110C" />
        <meta name="color-scheme" content="dark only" />
        <meta name="author" content={fullName} />
        <meta name="application-name" content={`${fullName} Portfolio`} />
      </head>
      <body className={`${figtree.variable} ${cormorant.variable} font-sans antialiased`}>
        <SideBar />
        <MobileNav />
        <main className="min-h-screen w-full lg:ml-[18%] lg:w-[82%]">
          <div className="flex min-h-screen flex-col gap-3 p-3 sm:gap-4 sm:p-4">
            {children}
          </div>
        </main>
        <Script id="ld-person" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify(personJsonLd)}
        </Script>
        <Script id="ld-website" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify(websiteJsonLd)}
        </Script>
      </body>
    </html>
  );
}

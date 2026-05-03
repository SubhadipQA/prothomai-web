import "./globals.css";

export const metadata = {
  title: {
    default: "Prothom Analytica India — We Build Organized Systems for India",
    template: "%s | Prothom Analytica India",
  },
  description:
    "Prothom Analytica India is a research-first technology company building organized systems for India's most ignored problems. Our first product is YPark — India's parking marketplace.",
  keywords: [
    "Prothom Analytica India",
    "parking marketplace India",
    "urban mobility India",
    "smart city India",
    "YPark",
    "organized parking India",
    "parking technology startup India",
    "research first technology company",
  ],
  authors: [{ name: "Prothom Analytica India" }],
  creator: "Prothom Analytica India",
  metadataBase: new URL("https://prothomai.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://prothomai.com",
    siteName: "Prothom Analytica India",
    title: "Prothom Analytica India — We Build Organized Systems for India",
    description:
      "Research-first technology company building organized systems for India's most ignored problems. First product — YPark, India's parking marketplace.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Prothom Analytica India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prothom Analytica India",
    description:
      "Research-first technology company building organized systems for India.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
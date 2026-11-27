import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import OnekoCat from "@/components/OnekoCat";
import SiteFooter from "@/components/SiteFooter";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const BASE_URL = "https://ayushpawshe.vercel.app";

export const metadata = {
  metadataBase: new URL(BASE_URL),

  // ── Tab title ──────────────────────────────────────────────────────────────
title: {
  default: "Ayush Pawshe - AI/ML Engineer & Software Engineer",
  template: "%s | Ayush Pawshe",
},

// ── Core description ───────────────────────────────────────────────────────
description:
  "Ayush Pawshe — AI/ML Engineer & Software Engineer. Building AI applications, RAG systems, AI agents, and backend APIs with Python, FastAPI, and modern AI technologies.",

  // ── Keywords ───────────────────────────────────────────────────────────────
  keywords: [
    "Ayush Pawshe",
    "AI ML Engineer",
    "Machine Learning Engineer",
    "Backend Developer",
    "Python Developer",
    "FastAPI",
    "Next.js",
    "Portfolio",
    "Software Engineer India",
    "AI Developer",
    "Deep Learning",
    "LLM",
    "RAG",
    "Full Stack Developer",
  ],

  // ── Author / creator ───────────────────────────────────────────────────────
  authors: [{ name: "Ayush Pawshe", url: BASE_URL }],
  creator: "Ayush Pawshe",
  publisher: "Ayush Pawshe",

  // ── Canonical & robots ─────────────────────────────────────────────────────
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },

  // ── Open Graph ─────────────────────────────────────────────────────────────
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Ayush Pawshe — Portfolio",
    title: "Ayush | AI ML Engineer",
    description:
      "AI/ML Engineer & Backend Developer building intelligent, reliable systems with Python, FastAPI, Next.js, and cutting-edge AI technologies.",
    images: [
      {
        url: "/avatar.png",
        width: 400,
        height: 400,
        alt: "Ayush Pawshe — AI ML Engineer",
      },
    ],
  },

  // ── Twitter / X Card ───────────────────────────────────────────────────────
  twitter: {
    card: "summary",
    site: "@ayushpawshe",
    creator: "@ayushpawshe",
    title: "Ayush - AI ML Engineer",
    description:
      "AI/ML Engineer & Backend Developer building intelligent, reliable systems.",
    images: ["/avatar.png"],
  },

  // ── Favicon / icons ────────────────────────────────────────────────────────
  icons: {
    icon: [
      { url: "/avatar.png", type: "image/png" },
    ],
    apple: "/avatar.png",
    shortcut: "/avatar.png",
  },

  // ── Verification placeholders (add your tokens when ready) ─────────────────
  verification: {
    google: "2_WOKb23ijb0xR1T01rMGdSkZK2SJ4TjPgwK_heyP3k",
  },
};

// ── JSON-LD Structured Data ─────────────────────────────────────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ayush Pawshe",
  url: BASE_URL,
  image: `${BASE_URL}/avatar.png`,
  jobTitle: "AI/ML Engineer & Software Engineer",
  description:
    "AI/ML Engineer and Software Engineer building AI applications, RAG systems, AI agents, and backend APIs with Python, FastAPI, and modern AI technologies.",
  email: "ayushpawshedev@gmail.com",
  sameAs: [
    "https://linkedin.com/in/ayushpawshe",
    "https://github.com/ayushpawshe",
    "https://x.com/ayushpawshe",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (stored === 'dark' || (!stored && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${instrumentSans.variable} font-sans antialiased bg-white text-slate-900 dark:bg-neutral-950 dark:text-slate-100 transition-colors`}
      >
        <OnekoCat />
        <Header />
        {children}
        <SiteFooter />

        {/* Fixed bottom blur strip */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-11 sm:h-14 select-none overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent dark:from-neutral-950 dark:via-neutral-950/80 dark:to-transparent" />
          <div className="absolute inset-0 backdrop-blur-[8px] [mask-image:linear-gradient(to_top,black_25%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_top,black_25%,transparent_100%)]" />
        </div>
      </body>
    </html>
  );
}

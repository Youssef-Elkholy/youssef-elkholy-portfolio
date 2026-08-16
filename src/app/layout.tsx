import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Youssef Elkholy — Frontend Engineer",
    template: "%s — Youssef Elkholy",
  },

  description:
    "Youssef Elkholy is a Frontend Engineer focused on building scalable, performant and thoughtful digital experiences with React, Next.js and TypeScript.",

  keywords: [
    "Youssef Elkholy",
    "Frontend Engineer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
  ],

  authors: [
    {
      name: "Youssef Elkholy",
    },
  ],

  creator: "Youssef Elkholy",

  metadataBase: new URL(
    "https://youssef-elkholy-portfolio.vercel.app",
  ),

  openGraph: {
    title: "Youssef Elkholy — Frontend Engineer",

    description:
      "Frontend Engineer focused on building scalable and thoughtful digital experiences.",

    url: "https://youssef-elkholy-portfolio.vercel.app",

    siteName: "Youssef Elkholy",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Youssef Elkholy — Frontend Engineer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Youssef Elkholy — Frontend Engineer",

    description:
      "Frontend Engineer focused on React, Next.js and TypeScript.",

    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Youssef Elkholy",
              jobTitle: "Frontend Engineer",
              url: "https://youssef-elkholy-portfolio.vercel.app",
              sameAs: [
                "https://github.com/Youssef-Elkholy",
                "https://www.linkedin.com/in/youssef-ashraf25/",
              ],
            }),
          }}
        />

      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col`}>{children}</body>
    </html>
  );
}

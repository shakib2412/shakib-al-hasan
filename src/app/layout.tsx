import type { Metadata } from "next";
import { Inter, Space_Grotesk, Fira_Code } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shakibalhasan.vercel.app"),
  title: "Shakib Al Hasan | Data Science & AI, Universität Hamburg",
  description:
    "M.Sc. Data Science & AI student at Universität Hamburg. Looking for working student roles in data and machine learning, up to 20 h/week from January 2027. Projects, IEEE ICKG 2025 paper and CV.",
  keywords: [
    "Shakib Al Hasan",
    "Data Scientist",
    "AI Engineer",
    "Machine Learning",
    "Deep Learning",
    "Portfolio",
    "Big Data Analytics",
    "NLP",
    "Data Science",
    "Working Student Hamburg",
    "PyTorch",
    "Python",
    "Research",
  ],
  authors: [{ name: "Shakib Al Hasan" }],
  creator: "Shakib Al Hasan",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shakibalhasan.vercel.app",
    siteName: "Shakib Al Hasan",
    title: "Shakib Al Hasan | Data Science & AI, Universität Hamburg",
    description:
      "M.Sc. Data Science & AI student in Hamburg. Working student roles in data and ML, up to 20 h/week from January 2027.",
    // image comes from src/app/opengraph-image.tsx (1200x630)
  },
  twitter: {
    card: "summary_large_image",
    title: "Shakib Al Hasan | Data Science & AI, Universität Hamburg",
    description:
      "M.Sc. Data Science & AI student in Hamburg. Working student roles in data and ML, up to 20 h/week from January 2027.",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#3b82f6" />
        <meta name="color-scheme" content="light dark" />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${firaCode.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ismail Bouhlal | Full-Stack Web Developer",
  description: "Premium portfolio showcasing 3+ years of full-stack development. Building complex web platforms with React, Next.js, Node.js, and modern tech stack.",
  keywords: ["Full-Stack Developer", "Web Developer", "React", "Next.js", "Node.js", "TypeScript", "Portfolio"],
  authors: [{ name: "Ismail Bouhlal" }],
  creator: "Ismail Bouhlal",
  metadataBase: new URL("https://ismail-bouhlal.com"),
  openGraph: {
    title: "Ismail Bouhlal | Full-Stack Web Developer",
    description: "Premium portfolio showcasing 3+ years of full-stack development. Building complex web platforms with React, Next.js, Node.js, and modern tech stack.",
    type: "website",
    url: "https://ismail-bouhlal.com",
    locale: "en_US",
    siteName: "Ismail Bouhlal - Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ismail Bouhlal | Full-Stack Web Developer",
    description: "Premium portfolio showcasing 3+ years of full-stack development.",
    creator: "@IsmailBouhlal",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0d1b2a" />
        <link rel="canonical" href="https://ismail-bouhlal.com" />
      </head>
      <body className={`${sora.variable} ${plusJakartaSans.variable}`}>{children}</body>
    </html>
  );
}

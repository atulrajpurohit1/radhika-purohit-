import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingActionButton } from "@/components/layout/floating-action-button";
import {
  contactInfo,
  footerContent,
  navLinks,
  siteName,
  socialLinks,
} from "@/data/home";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Radhika Purohit",
  description:
    "Radhika Purohit — expressive arts therapist, educator and artist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header siteName={siteName} navLinks={navLinks} />
        <main className="flex-1">{children}</main>
        <Footer
          siteName={siteName}
          contactInfo={contactInfo}
          socialLinks={socialLinks}
          newsletterConsentLabel={footerContent.newsletterConsentLabel}
        />
        <FloatingActionButton />
      </body>
    </html>
  );
}

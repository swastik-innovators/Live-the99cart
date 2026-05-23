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
  title: "99cart | Premium Digital Products & Assets Marketplace",
  description: "Discover and download premium UI kits, templates, source code, AI prompts, and digital assets from top creators worldwide.",
};

import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { headers } from "next/headers";

import { Providers } from "@/components/Providers";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const host = headersList.get("host") || "";

  // Resolve subdomain
  let subdomain = "";
  if (host.includes("localhost") || host.includes("lvh.me")) {
    const hostParts = host.split(":");
    const domainParts = hostParts[0].split(".");
    if (domainParts.length > 1) {
      subdomain = domainParts[0];
    }
  } else {
    const hostParts = host.split(".");
    if (hostParts.length > 2) {
      subdomain = hostParts[0];
    }
  }

  const reservedSubdomains = ["www", "creator", "hub", "admin", "api"];
  const isSubdomain = subdomain && !reservedSubdomains.includes(subdomain.toLowerCase());

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background">
        <Providers>
          {!isSubdomain && <Navbar />}
          <main className="flex-1 w-full bg-background">
            {children}
          </main>
          {!isSubdomain && <Footer />}
        </Providers>
      </body>
    </html>
  );
}

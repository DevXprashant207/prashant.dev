import type { Metadata, Viewport } from "next";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://prashantthakur.dev"),
  title: {
    default: "Prashant Thakur | Software Engineer",
    template: "%s | Prashant Thakur"
  },
  description:
    "Premium developer portfolio for Prashant Thakur, a software engineer focused on full-stack products, performant interfaces, and modern web systems.",
  applicationName: "Prashant Thakur Portfolio",
  authors: [{ name: "Prashant Thakur" }],
  creator: "Prashant Thakur",
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "MERN Developer",
    "React Developer",
    "Next.js Developer"
  ],
  openGraph: {
    title: "Prashant Thakur | Software Engineer",
    description:
      "A premium portfolio for software engineering opportunities, founder collaborations, and product-focused web work.",
    url: "https://prashantthakur.dev",
    siteName: "Prashant Thakur Portfolio",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Prashant Thakur portfolio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Prashant Thakur | Software Engineer",
    description:
      "A premium portfolio for software engineering opportunities, founder collaborations, and product-focused web work."
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#050816",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Prashant Thakur",
    jobTitle: "Full Stack Developer",
    url: "https://prashantthakur.dev",
    knowsAbout: ["Software Engineering", "React", "Next.js", "MERN", "Full Stack Development"]
  };

  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}

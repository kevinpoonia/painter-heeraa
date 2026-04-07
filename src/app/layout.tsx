import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://fastartpro.in"),
  title: "FastArt Pro | Premium Mural & Graffiti Studio",
  description: "Noida's leading brand for custom murals, graffiti, and fine art. Transforming spaces into stories.",
  applicationName: "FastArt Pro",
  keywords: ["mural art", "graffiti noida", "wall art", "beposke interior art", "canvas painting", "street art india"],
  authors: [{ name: "FastArt Pro Team" }],
  openGraph: {
    title: "FastArt Pro | Premium Mural & Graffiti Studio",
    description: "Noida's leading brand for custom murals, graffiti, and fine art. Transforming spaces into stories.",
    url: "https://fastartpro.in",
    siteName: "FastArt Pro",
    images: [{ url: "/images/pub_graffiti.jpg", width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FastArt Pro | Premium Mural & Graffiti Studio",
    description: "Noida's leading brand for custom murals, graffiti, and fine art. Transforming spaces into stories.",
    images: ["/images/pub_graffiti.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        <Navbar />
        <main style={{ minHeight: "100vh", paddingTop: "var(--nav-height)" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

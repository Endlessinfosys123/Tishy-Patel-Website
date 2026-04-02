import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/SEO/JsonLd";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { BackgroundBlobs } from "@/components/ui/BackgroundBlobs";
import { TechGrid } from "@/components/ui/TechGrid";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Tishy Patel | Tech Visionary & Growth Architect",
  description: "Official brand website of Tishy Patel. Founder & CEO of QUANTIFYRE LLP and ENDLESSINFOSYS. Explore the journey of innovation and impact.",
  keywords: ["Tishy Patel", "Founder", "CEO", "QUANTIFYRE LLP", "ENDLESSINFOSYS", "Entrepreneur", "Tech Architect"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfair.variable} ${jakarta.variable} font-body bg-bg-main text-text-primary antialiased`}>
        <CustomCursor />
        <BackgroundBlobs />
        <TechGrid />
        <Navbar />
        <main className="relative min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

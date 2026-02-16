import type { Metadata } from "next";
import "./globals.css";
import { BRAND } from "@/lib/constants";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LiveChat from "@/components/ui/LiveChat";

export const metadata: Metadata = {
  title: {
    default: BRAND.name,
    template: `%s | ${BRAND.name}`,
  },
  description: `${BRAND.tagline} - ${BRAND.mission}`,
  keywords: ["Interior Design", "Furniture", "Modular Furniture", "AI Room Planner", "Smart Furniture", "Nigeria", "Africa"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <LiveChat />
        <Footer />
      </body>
    </html>
  );
}

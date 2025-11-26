import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Sharath Nallanagula - Contemporary Fine Artist",
  description: "Award-winning contemporary fine artist and portrait specialist. Explore galleries, exhibitions, and commissioned works.",
  keywords: "contemporary art, portrait artist, fine art, Sharath Nallanagula, artist portfolio, paintings, exhibitions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}

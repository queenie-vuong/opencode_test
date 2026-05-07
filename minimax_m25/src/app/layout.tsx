import type { Metadata } from "next";
import { Playfair_Display, Space_Mono, Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/lib/ThemeContext";

const inter = Inter({ 
  variable: "--font-inter", 
  subsets: ["latin"],
  display: 'swap',
});

const playfair = Playfair_Display({ 
  variable: "--font-playfair", 
  subsets: ["latin"],
  display: 'swap',
});

const spaceMono = Space_Mono({ 
  variable: "--font-space-mono", 
  weight: ['400', '700'],
  subsets: ["latin"],
  display: 'swap',
});

const sourceSerif = Source_Serif_4({ 
  variable: "--font-source-serif", 
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "minimax_m25 | Portfolio & Blog",
  description: "A multi-purpose portfolio and blog web application with theme switching",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="minimal">
      <body className={`${inter.variable} ${playfair.variable} ${spaceMono.variable} ${sourceSerif.variable} min-h-full antialiased flex flex-col`}>
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
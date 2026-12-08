import type { Metadata } from "next";
import { Geist_Mono, Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Krish Sehgal",
  description: "A Software Developer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Analytics />
        {children}
      </body>
    </html>
  );
}

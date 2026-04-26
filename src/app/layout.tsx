import type { Metadata } from "next";
import { Inter, DM_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "4P's Car Dealer | Import, Export, Buy & Sell Cars in Pakistan",
  description:
    "Pakistan's trusted car dealer for importing, exporting, buying and selling quality vehicles. Browse our wide selection of local and imported cars.",
  keywords:
    "car dealer pakistan, import cars pakistan, export cars, buy car lahore, sell car pakistan, 4ps car dealer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${dmSans.variable} antialiased font-body`}
      >
        {children}
      </body>
    </html>
  );
}

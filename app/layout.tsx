import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mega Fitness Center | Zamboanga's Premier Gym",
  description:
    "Train with Zamboanga's internationally certified fitness trainer. Yoga, Pilates, Muay Thai, Kickboxing & more — inside SM City Mindpro.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.className}>
      <body className="min-h-screen bg-navy text-white antialiased">
        {children}
      </body>
    </html>
  );
}

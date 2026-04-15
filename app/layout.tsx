import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import AppCartShell from "./components/app-cart-shell";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "O'ley & Thusoo | Premium Food Experience",
  description: "Cinematic premium food brand website for O'ley & Thusoo Abbottabad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AppCartShell>{children}</AppCartShell>
      </body>
    </html>
  );
}

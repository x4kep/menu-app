import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CVET Cafe - Loyalty That Feels Like Home",
  description:
    "The premium loyalty platform for cafes. Points, rewards, daily offers, free spins, and skip the line - everything your regulars love.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[var(--color-cream)] text-[var(--color-espresso)] antialiased">
        {children}
      </body>
    </html>
  );
}

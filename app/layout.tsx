import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "MAHADI BATIK | Heritage Luxury Indonesia",
  description:
    "Landing page premium untuk MAHADI BATIK dengan nuansa heritage luxury Indonesia, artistik, dan siap dikembangkan ke katalog online."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}

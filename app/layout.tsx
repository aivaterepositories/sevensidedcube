import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SevenSidedCube - Dimension-Shifting Productivity",
  description: "Transform your workflow across seven dimensions of productivity. Experience the future of work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

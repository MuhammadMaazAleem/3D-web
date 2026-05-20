import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Formaet | Premium Modular Canvas Stretcher System",
  description: "Formaet is a modular canvas stretcher system crafted from 100% recycled ocean plastic. High-precision modular design for artists and curators.",
  openGraph: {
    title: "Formaet | Premium Modular Canvas Stretcher System",
    description: "Formaet is a modular canvas stretcher system crafted from 100% recycled ocean plastic.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

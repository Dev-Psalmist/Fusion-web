import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fusion Bistro — Where Flavor Meets Wellness",
  description:
    "Chef-made meals, cold-pressed juices, and guided meal plans for weight loss and weight gain. Menus for restaurants, hotels and shortlets, plus private chef experiences.",
  keywords: [
    "Fusion Bistro",
    "meal plans Lagos",
    "weight loss meal plan",
    "weight gain meal plan",
    "fresh juice delivery",
    "private chef Nigeria",
    "restaurant menu design",
  ],
  openGraph: {
    title: "Fusion Bistro — Where Flavor Meets Wellness",
    description:
      "Chef-made meals, cold-pressed juices, and guided meal plans. Delivered, cooked to order.",
    images: ["/brand/fusion-logo.jpg"],
    type: "website",
  },
  icons: {
    icon: "/brand/fusion-logo.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF8F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}

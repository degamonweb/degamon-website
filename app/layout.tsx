import type { Metadata } from "next";
import "./globals.css";
import {
  baloo,
  baloo2,
  yesevaOne,
  vt323,
  openSans,
  merriweather,
} from "./fonts";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "https://degaverse.vercel.app"
  ),
  title: {
    default: "Degamon - Jelajahi Dunia Monster Digital",
    template: "%s | Degamon",
  },
  description:
    "Degamon adalah ensiklopedia monster digital terlengkap. Temukan berbagai monster unik, pelajari elemen dan kekuatannya, serta nikmati karya ilustrator berbakat.",
  keywords: [
    "degamon",
    "monster",
    "digital",
    "koleksi",
    "game",
    "ilustrasi",
    "degalog",
  ],
  openGraph: {
    title: "Degamon - Jelajahi Dunia Monster Digital",
    description:
      "Temukan berbagai monster unik, pelajari elemen dan kekuatannya, serta nikmati karya ilustrator berbakat.",
    url: "/",
    siteName: "Degamon",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/assets/degamon-bg-red.webp",
        width: 1200,
        height: 630,
        alt: "Degamon Banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Degamon - Jelajahi Dunia Monster Digital",
    description: "Temukan berbagai monster unik di Degamon.",
    images: ["/assets/degamon-bg-red.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = [
    baloo.variable,
    baloo2.variable,
    yesevaOne.variable,
    vt323.variable,
    openSans.variable,
    merriweather.variable,
  ];
  const isProduction = process.env.NODE_ENV === "production";

  return (
    <html lang="id">
      {/* <GoogleTagManager gtmId="GTM-N3L6KNJN" /> */}
      <body
        className={`root-layout ${fontVariables.join(
          " "
        )} antialiased bg-white`}
        cz-shortcut-listen="true">
        {children}
      </body>
      {isProduction && <GoogleAnalytics gaId="G-PF27PCPEYS" />}
    </html>
  );
}

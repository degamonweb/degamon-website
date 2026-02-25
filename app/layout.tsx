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
import { BASE_URL } from "../lib/env";
import { ReactLenis } from "@/lib/lenis";
import { Amplitude } from "./amplitude";
import Script from "next/script";
import { Suspense } from "react";
import ContentsquareTracker from "./components/analytics/contentsquare-tracker";
import MainProvider from "./context/main-provider";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Degamon - Jelajahi Dunia Monster Digital",
    template: "%s | Degamon",
  },
  description:
    "Degamon adalah platform kreatif interaktif yang menggabungkan website kolektif dan Trading Card Game (TCG) dengan ilustrasi monster orisinal. Degamon menjadi wadah bagi pelajar dan kreator muda untuk membangun Intellectual Property (IP), mengembangkan ide monster, karya desain, ekosistem game, serta komunitas kreatif yang terbuka dan berdaya saing global.",
  verification: {
    google: "Pywjk801kuMBL2-9zqX0scH2exF6QzLKTFI7pvZwJ6A",
  },
  keywords: [
    "degamon",
    "pokemon",
    "tcg",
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
    url: BASE_URL,
    siteName: "Degamon",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/assets/degamon-bg-red.webp`,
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
    images: [`${BASE_URL}/assets/degamon-bg-red.webp`],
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
  const isProduction = process.env.NEXT_PUBLIC_APP_ENV === "production";

  return (
    <html lang="id">
      <head>
        {isProduction && (
          <Script
            id="contentsquare-tag"
            src="https://t.contentsquare.net/uxa/71d57a9a577c0.js"
            strategy="afterInteractive"
          />
        )}
      </head>
      {isProduction && <Amplitude />}
      <ReactLenis root>
        <body
          className={`root-layout ${fontVariables.join(
            " ",
          )} antialiased bg-white`}
          cz-shortcut-listen="true">
          {isProduction && (
            <Suspense fallback={null}>
              <ContentsquareTracker />
            </Suspense>
          )}
          <MainProvider>{children}</MainProvider>
        </body>
      </ReactLenis>
      {isProduction && <GoogleAnalytics gaId="G-PF27PCPEYS" />}
    </html>
  );
}

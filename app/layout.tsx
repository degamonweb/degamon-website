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
  title: "Degamon",
  description: "Degamon",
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

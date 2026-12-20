import {
  Baloo_2,
  Yeseva_One,
  Open_Sans,
  Merriweather,
} from "next/font/google";
import localFont from "next/font/local";

export const baloo = localFont({
  src: "./fonts/baloo-regular-latin.woff2",
  variable: "--font-baloo",
  display: "swap",
  // Hanya dipakai banner cookie & halaman info; tidak perlu bersaing dengan aset hero.
  preload: false,
});

export const baloo2 = Baloo_2({
  variable: "--font-baloo2",
  subsets: ["latin"],
});

export const yesevaOne = Yeseva_One({
  weight: ["400"],
  variable: "--font-yeseva-one",
  subsets: ["latin"],
});

export const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap",
});

export const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
});

// Jersey 10 & VT323 (font pixel Beranda) di-inline lewat app/fonts/pixel-fonts.css.

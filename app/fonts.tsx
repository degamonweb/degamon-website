import {
  Baloo_2,
  Yeseva_One,
  VT323,
  Open_Sans,
  Merriweather,
  Jersey_10,
} from "next/font/google";
import localFont from "next/font/local";

export const baloo = localFont({
  src: "./fonts/baloo-regular.ttf",
  variable: "--font-baloo",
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

export const vt323 = VT323({
  weight: ["400"],
  variable: "--font-vt323",
  subsets: ["latin"],
});

export const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
});

export const jersey10 = Jersey_10({
  weight: ["400"],
  variable: "--font-jersey-10",
  subsets: ["latin"],
});

"use client";

import {
  BellIcon,
  CaretDownIcon,
  CaretRightIcon,
  GlobeHemisphereWestIcon,
  MoonIcon,
  NoteIcon,
} from "@phosphor-icons/react";
import HamburgerBtn from "../hamburger-btn";
import Link from "next/link";

export default function HomeNavbar() {
  return (
    <nav className="navbar-section w-full h-[100px] p-[25px] flex items-center justify-between z-50">
      <div className="navbar-left-side hidden _flex items-center gap-[10px]">
        <HamburgerBtn />
        <div className="notinote-grouped-btn md:hidden text-red-500 bg-white rounded-[6px]">
          <button className="p-[10px] pr-[5px] rounded-[6px] hover:bg-neutral-100 active:scale-95 transition-all duration-300">
            <BellIcon className="w-[16px] lg:w-[18px] h-[16px] lg:h-[18px]" />
          </button>
          <button className="p-[10px] pl-[5px] rounded-[6px] hover:bg-neutral-100 active:scale-95 transition-all duration-300">
            <NoteIcon className="w-[16px] lg:w-[18px] h-[16px] lg:h-[18px]" />
          </button>
        </div>
        <button className="theme-toggle-btn hidden md:block lg:hidden text-red-500 bg-white p-[10px] rounded-[6px] hover:bg-neutral-100 active:scale-95 transition-all duration-300">
          <MoonIcon className="w-[16px] lg:w-[18px] h-[16px] lg:h-[18px]" />
        </button>
      </div>
      <div className="navbar-right-side hidden _flex items-center gap-[10px]">
        <button className="theme-toggle-btn hidden lg:block text-red-500 bg-white p-[10px] rounded-[6px] hover:bg-neutral-100 active:scale-95 transition-all duration-300">
          <MoonIcon className="w-[16px] lg:w-[18px] h-[16px] lg:h-[18px]" />
        </button>
        <div className="notinote-grouped-btn hidden md:block text-red-500 bg-white rounded-[6px]">
          <button className="p-[10px] pr-[5px] rounded-[6px] hover:bg-neutral-100 active:scale-95 transition-all duration-300">
            <BellIcon className="w-[16px] lg:w-[18px] h-[16px] lg:h-[18px]" />
          </button>
          <button className="p-[10px] pl-[5px] rounded-[6px] hover:bg-neutral-100 active:scale-95 transition-all duration-300">
            <NoteIcon className="w-[16px] lg:w-[18px] h-[16px] lg:h-[18px]" />
          </button>
        </div>
        <button className="lang-btn text-red-500 bg-white p-[10px] gap-[10px] rounded-[6px] hidden md:flex items-center hover:bg-neutral-100 active:scale-95 transition-all duration-300">
          <span className="globe-text-wrapper flex items-center gap-[6px]">
            <GlobeHemisphereWestIcon className="w-[16px] lg:w-[18px] h-[16px] lg:h-[18px]" />
            <span className="font-sans-paragraph font-semibold text-xs lg:text-sm leading-4 lg:leading-3">
              ID
            </span>
          </span>
          <CaretDownIcon
            className="w-[12px] lg:w-[14px] h-[12px] lg:h-[14px]"
            weight="fill"
          />
        </button>
        {/* Tombol jelajah mobile */}
        <button className="explore-btn text-red-500 bg-white px-[20px] py-[10px] rounded-[6px] md:hidden font-sans-paragraph font-medium text-xs leading-4 hover:bg-neutral-100 active:scale-95 transition-all duration-300">
          Eksplorasi
        </button>
        {/* Tombol jelajah PC */}
        <Link
          href="/degalog"
          className="explore-btn text-red-500 bg-white p-[10px] pl-5 rounded-[6px] gap-[10px] hidden md:flex items-center hover:bg-neutral-100 active:scale-95 transition-all duration-300">
          <span className="font-sans-paragraph font-medium text-xs lg:text-sm leading-4 lg:leading-4.5">
            Mulai Jelajah
          </span>
          <CaretRightIcon
            className="w-[12px] lg:w-[14px] h-[12px] lg:h-[14px]"
            weight="bold"
          />
        </Link>
      </div>
    </nav>
  );
}

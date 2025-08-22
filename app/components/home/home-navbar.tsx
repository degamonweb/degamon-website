"use client";

import {
  BellIcon,
  CaretDownIcon,
  CaretRightIcon,
  GlobeHemisphereWestIcon,
  MoonIcon,
  NoteIcon,
  NotificationIcon,
} from "@phosphor-icons/react";
import HamburgerBtn from "../hamburger-btn";

export default function HomeNavbar() {
  return (
    <nav className="navbar-section w-full h-[100px] p-[25px] flex items-center justify-between z-50">
      <div className="navbar-left-side">
        <HamburgerBtn />
      </div>
      <div className="navbar-right-side flex items-center gap-[10px]">
        <button className="theme-toggle-btn text-red-500 bg-white p-[10px] rounded-[6px]">
          <MoonIcon width={18} height={18} />
        </button>
        <div className="notinote-grouped-btn text-red-500 bg-white rounded-[6px]">
          <button className="p-[10px] pr-[5px] rounded-[6px]">
            <BellIcon width={18} height={18} />
          </button>
          <button className="p-[10px] pl-[5px] rounded-[6px]">
            <NoteIcon width={18} height={18} />
          </button>
        </div>
        {/* FIXME: Tombol lebih tinggi dari lainnya */}
        <button className="lang-btn text-red-500 bg-white p-[10px] gap-[10px] rounded-[6px] flex items-center">
          <span className="globe-text-wrapper flex items-center gap-[6px]">
            <GlobeHemisphereWestIcon width={18} height={18} />
            <span className="font-sans-paragraph font-semibold text-sm leading-5">
              ID
            </span>
          </span>
          <CaretDownIcon width={14} height={14} weight="fill" />
        </button>
        <button className="explore-btn text-red-500 bg-white p-[10px] rounded-[6px] gap-[10px] flex items-center">
          <span className="font-sans-paragraph font-medium text-sm leading-5">
            Mulai Jelajah
          </span>
          <CaretRightIcon width={14} height={14} weight="bold" />
        </button>
      </div>
    </nav>
  );
}

"use client";

import Image from "next/image";

import {
  BellIcon,
  CaretDownIcon,
  CaretRightIcon,
  GlobeHemisphereWestIcon,
  MoonIcon,
  NoteIcon,
} from "@phosphor-icons/react";

export default function Navbar() {
  return (
    <div className="degalog-navbar">
      <div className="left-side">
        <div className="relative logo-container w-[120px] h-[55px]">
          <Image src="/assets/degamon-logo-large.png" alt="Logo Degamon" fill />
        </div>
      </div>
      <div className="right-side">
        <div className="nav-links">
          <a href="" className="nav-link">
            Beranda
          </a>
          <a href="" className="nav-link">
            DegaLog
          </a>
          <a href="" className="nav-link">
            Berita
          </a>
          <a href="" className="nav-link">
            Saluran
          </a>
        </div>
        <div className="nav-btns hidden items-center gap-[10px]">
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
          <button className="lang-btn text-red-500 bg-white p-[10px] gap-[10px] rounded-[6px] flex items-center">
            <span className="globe-text-wrapper flex items-center gap-[6px]">
              <GlobeHemisphereWestIcon width={18} height={18} />
              <span className="font-sans-paragraph font-semibold text-sm leading-3">
                ID
              </span>
            </span>
            <CaretDownIcon width={14} height={14} weight="fill" />
          </button>
          <button className="explore-btn text-red-500 bg-white p-[10px] pl-5 rounded-[6px] gap-[10px] flex items-center">
            <span className="font-sans-paragraph font-medium text-sm leading-[18px]">
              Mulai Jelajah
            </span>
            <CaretRightIcon width={14} height={14} weight="bold" />
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";

import {
  BellIcon,
  CaretDownIcon,
  CaretRightIcon,
  GlobeHemisphereWestIcon,
  ListIcon,
  MoonIcon,
  NoteIcon,
} from "@phosphor-icons/react";

export default function Navbar() {
  return (
    <div className="degalog-navbar flex justify-between items-center p-[10px] mb-[40px]">
      <div className="left-side">
        <div className="relative logo-container w-[87px] h-[40px]">
          <Image src="/assets/degamon-logo-large.png" alt="Logo Degamon" fill />
        </div>
      </div>
      <div className="right-side hidden">
        <div className="nav-links hidden">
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
        <div className="nav-btns flex items-center gap-[6px]">
          {/* Tombol toggle tema */}
          <button className="theme-toggle-btn hidden text-red-500 bg-white p-[10px] rounded-[6px]">
            <MoonIcon width={18} height={18} />
          </button>
          {/* Tombol notifikasi dan catatan */}
          <div className="notinote-grouped-btn text-red-500 bg-white rounded-[6px] border border-red-500 w-fit">
            <button className="p-[10px] pr-[5px] rounded-[6px]">
              <BellIcon className="w-[14px] h-[14px]" />
            </button>
            <button className="p-[10px] pl-[5px] rounded-[6px]">
              <NoteIcon className="w-[14px] h-[14px]" />
            </button>
          </div>
          {/* Tombol translate bahasa */}
          <button className="lang-btn hidden text-red-500 bg-white p-[10px] gap-[10px] rounded-[6px] _flex items-center">
            <span className="globe-text-wrapper flex items-center gap-[6px]">
              <GlobeHemisphereWestIcon width={18} height={18} />
              <span className="font-sans-paragraph font-semibold text-sm leading-3">
                ID
              </span>
            </span>
            <CaretDownIcon width={14} height={14} weight="fill" />
          </button>
          {/* Tombol eksplorasi mobile */}
          <button className="explore-btn-mobile text-white bg-red-500 px-[20px] py-[10px] rounded-[6px] gap-[10px] flex items-center font-sans-paragraph font-medium text-sm leading-4">
            Eksplorasi
          </button>
          {/* Tombol eksplorasi Tablet/PC */}
          <button className="explore-btn hidden text-white bg-red-500 p-[10px] pl-5 rounded-[6px] gap-[10px] _flex items-center">
            <span className="font-sans-paragraph font-medium text-sm leading-[18px]">
              Mulai Jelajah
            </span>
            <CaretRightIcon width={14} height={14} weight="bold" />
          </button>
          {/* Menu hamburger */}
          <button className="navbar-btn p-[10px] bg-red-500 text-white rounded-[4px]">
            <ListIcon weight="bold" className="w-[14px] h-[14px]" />
          </button>
        </div>
      </div>
    </div>
  );
}

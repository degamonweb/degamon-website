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
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="degalog-navbar flex justify-between items-center p-[10px]">
      <div className="left-side">
        <div className="relative logo-container w-[87px] md:w-[120px] h-[40px] md:h-[55px]">
          <Link href="/">
            <Image
              src="/assets/degamon-logo-large.webp"
              alt="Logo Degamon"
              fill
              sizes="(max-width: 767px) 87px, 120px"
            />
          </Link>
        </div>
      </div>
      <div className=" right-side flex items-center gap-[100px]">
        <div className="nav-links hidden lg:flex gap-[30px] font-sans-paragraph font-normal text-sm leading-5 text-red-500">
          <Link
            href="/"
            className="nav-link hover:text-red-600 hover:font-semibold active:text-red-700 transition-all duration-300">
            Beranda
          </Link>
          <Link
            href="/degalog"
            className="nav-link hover:text-red-600 hover:font-semibold active:text-red-700 transition-all duration-300">
            DegaLog
          </Link>
          {/* <Link href="#" className="nav-link hover:text-red-600 hover:font-semibold active:text-red-700 transition-all duration-300">
            Berita
          </Link> */}
          <Link
            href="https://whatsapp.com/channel/0029Vb6A7hFH5JLvy6mJ5a3w"
            target="_blank"
            className="nav-link hover:text-red-600 hover:font-semibold active:text-red-700 transition-all duration-300">
            Saluran
          </Link>
        </div>
        <div className="nav-btns hidden _flex items-center gap-[6px]">
          {/* Tombol toggle tema */}
          <button className="theme-toggle-btn hidden md:block text-red-500 bg-white p-[10px] rounded-[6px] border border-red-500 hover:bg-red-50 active:scale-95 transition-all duration-300">
            <MoonIcon className="w-[18px] h-[18px]" />
          </button>
          {/* Tombol notifikasi dan catatan */}
          <div className="notinote-grouped-btn text-red-500 bg-white rounded-[6px] border border-red-500 w-fit">
            <button className="p-[10px] pr-[5px] rounded-[6px] hover:bg-red-50 active:scale-95 transition-all duration-300">
              <BellIcon className="w-[14px] md:w-[18px] h-[14px] md:h-[18px]" />
            </button>
            <button className="p-[10px] pl-[5px] rounded-[6px] hover:bg-red-50 active:scale-95 transition-all duration-300">
              <NoteIcon className="w-[14px] md:w-[18px] h-[14px] md:h-[18px]" />
            </button>
          </div>
          {/* Tombol translate bahasa */}
          <button className="lang-btn hidden md:flex md:items-center text-red-500 bg-white p-[10px] gap-[10px] rounded-[6px] border border-red-500 hover:bg-red-50 active:scale-95 transition-all duration-300">
            <span className="globe-text-wrapper flex items-center gap-[6px]">
              <GlobeHemisphereWestIcon className="w-[18px] h-[18px]" />
              <span className="font-sans-paragraph font-semibold text-sm leading-3">
                ID
              </span>
            </span>
            <CaretDownIcon className="w-[14px] h-[14px]" weight="fill" />
          </button>
          {/* Tombol eksplorasi mobile */}
          <button className="explore-btn-mobile flex md:hidden items-center text-white bg-red-500 px-[20px] py-[10px] rounded-[6px] gap-[10px] font-sans-paragraph font-medium text-sm leading-4 hover:bg-red-700 active:scale-95 transition-all duration-300">
            Eksplorasi
          </button>
          {/* Tombol eksplorasi Tablet/PC */}
          <button className="explore-btn hidden md:flex md:items-center text-white bg-red-500 p-[10px] pl-5 rounded-[6px] gap-[10px] hover:bg-red-700 active:scale-95 transition-all duration-300">
            <span className="font-sans-paragraph font-medium text-sm leading-[18px]">
              Mulai Jelajah
            </span>
            <CaretRightIcon className="w-[14px] h-[14px]" weight="bold" />
          </button>
          {/* Menu hamburger */}
          <button className="navbar-btn p-[10px] bg-red-500 text-white rounded-[4px] hover:bg-red-700 active:scale-95 transition-all duration-300">
            <ListIcon
              weight="bold"
              className="w-[14px] md:w-[18px] h-[14px] md:h-[18px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}

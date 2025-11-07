"use client";

import {
  ListBulletsIcon,
  LockIcon,
  NoteBlankIcon,
  ShareIcon,
} from "@phosphor-icons/react";

export default function Btns() {
  return (
    <div className="">
      <div className="btns-left">
        <button>Deskripsi</button>
        <button>
          <span>Kisah Monster</span>
          <LockIcon className="w-[18px] h-[18px]" />
        </button>
        <button>
          <span>Buku Konsep</span>
          <LockIcon className="w-[18px] h-[18px]" />
        </button>
        <button>
          <span>Unduh Aset</span>
          <LockIcon className="w-[18px] h-[18px]" />
        </button>
      </div>
      <div className="btns-right">
        <div className="btn-right-group">
          <button className="btn-right">
            <NoteBlankIcon className="w-[26px] h-[26px]" />
          </button>
          <div className="vertical-bar"></div>
          <button className="btn-right">
            <ListBulletsIcon className="w-[26px] h-[26px]" />
          </button>
          <div className="vertical-bar"></div>
          <button className="btn-right">
            <ShareIcon className="w-[26px] h-[26px]" />
          </button>
        </div>
      </div>
    </div>
  );
}

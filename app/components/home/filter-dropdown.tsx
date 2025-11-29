"use client";

import { useState, useRef, useEffect } from "react";
import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react";

// --- TIPE PROPS KOMPONEN DROPDOWN ---
interface FilterDropdownProps {
  label: string;
  icon: React.ReactNode;
  options: string[];
  align?: "left" | "right";
  isSort?: boolean; // True = behavior seperti radio button (pilih 1), False = checkbox (pilih banyak)
  selected: string[];
  defaultSelected?: string[];
  onChange: (items: string[]) => void;
}
// --- KOMPONEN DROPDOWN (Reusable) ---
export default function FilterDropdown({
  label,
  icon,
  options,
  align = "left",
  isSort = false,
  selected,
  defaultSelected = [],
  onChange,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Effect: Menutup dropdown jika klik di luar area komponen
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Logic saat item dipilih
  const handleSelect = (option: string) => {
    if (isSort) {
      // Mode Sort: Hanya boleh pilih 1 (ganti langsung)
      onChange([option]);
    } else {
      // Mode Filter: Boleh pilih banyak (toggle)
      if (selected.includes(option)) {
        onChange(selected.filter((item) => item !== option)); // Hapus
      } else {
        onChange([...selected, option]); // Tambah
      }
    }
  };

  // Logic Reset
  const handleReset = () => {
    onChange(defaultSelected);
  };

  // Cek apakah ada filter yang aktif untuk styling tombol
  const isActive = selected.length > 0;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Tombol Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] transition-colors duration-200 border border-transparent
          bg-red-500 text-white`}>
        {icon}
        <span className="hidden md:inline font-sans-paragraph font-semibold">
          {label} {isActive && !isSort && `(${selected.length})`}
        </span>
        <CaretDownIcon
          weight="bold"
          className={`w-[14px] lg:w-[16px] h-[14px] lg:h-[16px] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Konten Dropdown (Popup) */}
      {isOpen && (
        <div
          className={`absolute top-[calc(100%+8px)] ${
            align === "right" ? "right-0" : "left-0"
          } w-[240px] bg-white rounded-[12px] shadow-xl border border-neutral-100 z-50 overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200`}>
          {/* Header Mobile (Optional untuk memperjelas konteks di layar kecil) */}
          <div className="p-3 border-b border-neutral-100 md:hidden bg-neutral-50">
            <span className="font-semibold text-red-500 text-sm">{label}</span>
          </div>

          {/* List Item */}
          <div className="flex flex-col p-2 max-h-[300px] overflow-y-auto">
            {options.map((option, idx) => {
              const isChecked = selected.includes(option);
              return (
                <label
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-[8px] hover:bg-red-50 cursor-pointer group select-none transition-colors">
                  <span
                    className={`font-sans-paragraph text-sm font-medium transition-colors ${
                      isChecked
                        ? "text-red-500 font-semibold"
                        : "text-neutral-600 group-hover:text-red-500"
                    }`}>
                    {option}
                  </span>

                  {/* Input Hidden (Logic ditangani JS) */}
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleSelect(option)}
                    className="hidden"
                  />

                  {/* Custom Checkbox UI */}
                  <div
                    className={`w-5 h-5 border-2 rounded-[4px] flex items-center justify-center transition-all ${
                      isChecked
                        ? "bg-red-500 border-red-500"
                        : "border-neutral-300 bg-white"
                    }`}>
                    {isChecked && (
                      <CheckIcon className="text-white w-3 h-3" weight="bold" />
                    )}
                  </div>
                </label>
              );
            })}
          </div>

          {/* Footer Tombol Aksi */}
          <div className="p-3 bg-white border-t border-neutral-100 flex gap-2">
            <button
              className="flex-1 py-2 px-3 rounded-[6px] border border-red-200 text-red-400 text-xs font-bold hover:bg-red-50 transition-colors"
              onClick={handleReset}>
              Reset
            </button>
            <button
              className="flex-1 py-2 px-3 rounded-[6px] bg-red-500 text-white text-xs font-bold hover:bg-red-600 shadow-md shadow-red-200 transition-colors"
              onClick={() => setIsOpen(false)}>
              Konfirmasi
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

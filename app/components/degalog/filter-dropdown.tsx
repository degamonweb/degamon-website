// filter-dropdown.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react";
import { XIcon } from "lucide-react";
import { capitalize } from "@/lib/utils";
import { elements as Element } from "@/generated/prisma/client";

import { MonsterFilterType } from "@/app/types";
import { sendApplyFilterEvent } from "@/lib/ga";

// --- TIPE PROPS KOMPONEN DROPDOWN ---
interface FilterDropdownProps {
  label: string;
  filterType: MonsterFilterType;
  icon: React.ReactNode;
  options: string[];
  elements?: Element[];
  align?: "left" | "right";
  isSort?: boolean; // True = behavior seperti radio button (pilih 1), False = checkbox (pilih banyak)
  selected: string[];
  defaultSelected?: string[];
  onChange: (items: string[]) => void;
  className?: string;
}
// --- KOMPONEN DROPDOWN (Reusable) ---
// FIXME: Struktur kode buruk
export default function FilterDropdown({
  label,
  filterType,
  icon,
  options,
  elements,
  align = "left",
  isSort = false,
  selected,
  defaultSelected = [],
  onChange,
  className = "relative",
}: FilterDropdownProps) {
  if (!isSort && !elements) {
    throw new Error(
      "'elements' is required in <FilterDropdown /> for isSort = false",
    );
  }

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  // State sementara untuk mobile agar user harus klik "Konfirmasi" dulu baru apply
  const [tempSelected, setTempSelected] = useState<string[]>(selected);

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
      setTempSelected([option]);
    } else {
      // Mode Filter: Boleh pilih banyak (toggle)
      if (tempSelected.includes(option)) {
        setTempSelected(tempSelected.filter((item) => item !== option)); // Hapus
      } else {
        setTempSelected([...tempSelected, option]); // Tambah
      }
    }
  };

  // Logic Confirm
  const handleConfirm = () => {
    onChange(tempSelected);
    setIsOpen(false);
    sendApplyFilterEvent({
      page: "degalog",
      filter_type: filterType,
      filter_value: tempSelected.join(","),
    });
  };

  // Logic Reset
  const handleReset = () => {
    setTempSelected(defaultSelected);
    onChange(defaultSelected);
    setIsOpen(false);
  };

  // Cek apakah ada filter yang aktif untuk styling tombol
  const isActive = selected.length > 0;

  const capitalizedSelected = isSort ? [] : selected.map((s) => capitalize(s));

  const selectedLabel =
    capitalizedSelected.length > 0
      ? capitalizedSelected.join(", ").length >= 10
        ? capitalizedSelected.join(", ").slice(0, 10) + "..."
        : capitalizedSelected.join(", ")
      : label;

  const btnClassName = isSort
    ? "btn flex items-center justify-center gap-[5px] md:gap-[10px] px-[16px] md:px-[12px] py-[10px] _aspect-square _md:aspect-auto rounded-[8px] bg-red-500 text-white cursor-pointer hover:bg-red-600 active:scale-95 transition-all duration-300"
    : "btn w-full flex items-center justify-between gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white cursor-pointer hover:bg-red-600 active:scale-95 transition-all duration-300";

  const ariaLabel = `Tombol ${isSort ? "sortir" : "filter"} ${label.toLowerCase()}`;

  return (
    <div className={className} ref={dropdownRef}>
      {/* Tombol Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={ariaLabel}
        className={btnClassName}>
        <div className="flex items-center justify-between gap-[5px] md:gap-[10px]">
          {icon}
          {!isSort && (
            <div className="flex items-center gap-[5px] md:gap-[10px]">
              <span className="font-sans-paragraph font-medium text-xs md:text-base leading-4 md:leading-6">
                {selectedLabel}
              </span>
            </div>
          )}
        </div>
        {!isSort && (
          <span className="flex items-center gap-[2.5px] md:gap-[5px] text-xs md:text-base">
            {isActive && !isSort && <span>({selected.length})</span>}
            <CaretDownIcon
              weight="bold"
              className={`w-[14px] lg:w-[16px] h-[14px] lg:h-[16px] transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </span>
        )}
      </button>

      {/* Konten Dropdown Mobile (Popup) */}

      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex flex-col justify-end">
          {/* Backdrop Gelap */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsOpen(false)}
          />

          {/* Konten Drawer Slide Up */}
          <div className="relative w-full bg-white rounded-t-[20px] p-5 shadow-2xl animate-in slide-in-from-bottom duration-300 max-h-[85vh] flex flex-col">
            {/* Header Mobile */}
            <div className="flex items-center justify-between mb-2 relative">
              <div className="w-8" /> {/* Spacer */}
              <h2 className="text-red-500 font-bold text-lg text-center">
                Filter {label}
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center text-neutral-400 hover:text-neutral-600">
                <XIcon size={24} />
              </button>
            </div>

            {/* Garis Separator Header */}
            <div className="w-full h-[1px] bg-red-100 mb-5 mt-2" />

            {/* List Option Grid */}
            <div data-lenis-prevent className="grid grid-cols-2 gap-3 overflow-y-auto overscroll-contain pr-1 pb-4">
              {options.map((option, idx) => {
                const isChecked = tempSelected.includes(option);
                return (
                  <label
                    key={idx}
                    className={`flex items-center justify-between px-4 py-3 rounded-[8px] border cursor-pointer transition-all duration-200 ${
                      isChecked
                        ? "border-red-300 bg-white shadow-sm"
                        : "border-neutral-200 bg-white text-neutral-400"
                    }`}>
                    <span
                      className={`text-sm font-medium ${
                        isChecked ? "text-red-400" : "text-neutral-400"
                      }`}>
                      {capitalize(option)}
                    </span>
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={isChecked}
                      onChange={() => handleSelect(option)}
                    />
                    {/* Custom Checkbox UI Mobile */}
                    <div
                      className={`w-5 h-5 rounded-[4px] border flex items-center justify-center transition-colors ${
                        isChecked
                          ? "border-red-400 bg-white"
                          : "border-neutral-300 bg-white"
                      }`}>
                      {isChecked && (
                        <div className="w-3 h-3 bg-red-400 rounded-[2px]" />
                      )}
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Footer Buttons Mobile */}
            <div className="flex gap-3 mt-4 pt-2 border-t border-neutral-50">
              <button
                onClick={handleReset}
                className="flex-1 py-3 px-4 rounded-[8px] bg-red-50 text-red-500 text-sm font-bold border border-red-100 active:scale-95 transition-transform cursor-pointer">
                Reset
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 py-3 px-4 rounded-[8px] bg-red-500 text-white text-sm font-bold shadow-lg shadow-red-200 active:scale-95 transition-transform cursor-pointer">
                Konfirmasi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Konten Dropdown Desktop (Popup) */}
      {isOpen && (
        <div
          className={`absolute top-[calc(100%+8px)] ${
            align === "right" ? "right-0" : "left-0"
          } w-[240px] bg-white rounded-[12px] shadow-xl border border-neutral-100 z-50 overflow-hidden hidden md:flex flex-col animate-in fade-in zoom-in-95 duration-200`}>
          {/* Header Mobile (Optional untuk memperjelas konteks di layar kecil) */}
          <div className="p-3 border-b border-neutral-100 md:hidden bg-neutral-50">
            <span className="font-semibold text-red-500 text-sm">{label}</span>
          </div>

          {/* List Item */}
          <div data-lenis-prevent className="flex flex-col p-2 max-h-[300px] overflow-y-auto overscroll-contain">
            {options.map((option, idx) => {
              const isChecked = tempSelected.includes(option);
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
                    {capitalize(option)}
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
              className="flex-1 py-2 px-3 rounded-[6px] border border-red-200 text-red-400 text-xs font-bold hover:bg-red-50 transition-all duration-300 active:scale-95 cursor-pointer"
              onClick={() => handleReset()}>
              Reset
            </button>
            <button
              className="flex-1 py-2 px-3 rounded-[6px] bg-red-500 text-white text-xs font-bold hover:bg-red-600 shadow-md shadow-red-200 transition-all duration-300 active:scale-95 cursor-pointer"
              onClick={() => handleConfirm()}>
              Konfirmasi
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

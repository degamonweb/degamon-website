"use client";

import { useState, useRef, useEffect } from "react";
import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react";
import { XIcon } from "lucide-react";
import { capitalize } from "@/lib/utils";
import { elements as Element } from "@/generated/prisma/client";

import { sendApplyFilterEvent } from "@/lib/ga";
import { MonsterFilterType } from "@/app/types";

interface FilterDropdownProps {
  label: string;
  filterType: MonsterFilterType;
  icon: React.ReactNode;
  options: string[];
  elements?: Element[];
  align?: "left" | "right";
  isSort?: boolean; 
  selected: string[];
  defaultSelected?: string[];
  onChange: (items: string[]) => void;
  className?: string;
}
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
    throw new Error("'elements' is required for isSort = false");
  }

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [tempSelected, setTempSelected] = useState<string[]>(selected);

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

  const handleSelect = (option: string) => {
    if (isSort) {
      setTempSelected([option]);
    } else {
      if (tempSelected.includes(option)) {
        setTempSelected(tempSelected.filter((item) => item !== option)); 
      } else {
        setTempSelected([...tempSelected, option]); 
      }
    }
  };

  const handleConfirm = () => {
    onChange(tempSelected);
    setIsOpen(false);

    sendApplyFilterEvent({
      page: "home",
      filter_type: filterType,
      filter_value: tempSelected.join(","),
    });
  };

  const handleReset = () => {
    setTempSelected(defaultSelected);
    onChange(defaultSelected);
    setIsOpen(false);
  };

  const isActive = selected.length > 0;

  const capitalizedSelected = isSort ? [] : selected.map((s) => capitalize(s));

  const selectedLabel =
    capitalizedSelected.length > 0
      ? capitalizedSelected.join(", ").length >= 10
        ? capitalizedSelected.join(", ").slice(0, 10) + "..."
        : capitalizedSelected.join(", ")
      : label;

  const ariaLabel = `Tombol ${isSort ? "sortir" : "filter"} ${label.toLowerCase()}`;

  return (
    <div className={className} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={ariaLabel}
        className={`btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] transition-colors duration-200 border border-transparent
          bg-red-500 text-white cursor-pointer hover:bg-red-600 active:scale-95`}>
        {icon}
        <span className="hidden md:inline font-sans-paragraph font-medium text-[18px] leading-7">
          {selectedLabel}
        </span>
        <span className="flex items-center gap-[2.5px] md:gap-[5px] text-sm md:text-base">
          {isActive && !isSort && <span>({selected.length})</span>}
          <CaretDownIcon
            weight="bold"
            className={`w-[14px] lg:w-[16px] h-[14px] lg:h-[16px] transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex flex-col justify-end">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsOpen(false)}
          />

          <div className="relative w-full bg-white rounded-t-[20px] p-5 shadow-2xl animate-in slide-in-from-bottom duration-300 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between mb-2 relative">
              <div className="w-8" /> 
              <h3 className="text-red-500 font-bold text-lg text-center">
                Filter {label}
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center text-neutral-400 hover:text-neutral-600">
                <XIcon size={24} />
              </button>
            </div>

            <div className="w-full h-[1px] bg-red-100 mb-5 mt-2" />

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

      {isOpen && (
        <div
          className={`absolute top-[calc(100%+8px)] ${
            align === "right" ? "right-0" : "left-0"
          } w-[240px] bg-white rounded-[12px] shadow-xl border border-neutral-100 z-50 overflow-hidden hidden md:flex flex-col animate-in fade-in zoom-in-95 duration-200`}>
          <div className="p-3 border-b border-neutral-100 md:hidden bg-neutral-50">
            <span className="font-semibold text-red-500 text-sm">{label}</span>
          </div>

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

                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleSelect(option)}
                    className="hidden"
                  />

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

          <div className="p-3 bg-white border-t border-neutral-100 flex gap-2">
            <button
              className="flex-1 py-2 px-3 rounded-[6px] border border-red-200 text-red-400 text-xs font-bold hover:bg-red-50 transition-colors active:scale-95 cursor-pointer"
              onClick={() => handleReset()}>
              Reset
            </button>
            <button
              className="flex-1 py-2 px-3 rounded-[6px] bg-red-500 text-white text-xs font-bold hover:bg-red-600 shadow-md shadow-red-200 transition-colors active:scale-95 cursor-pointer"
              onClick={() => handleConfirm()}>
              Konfirmasi
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

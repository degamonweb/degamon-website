import { RocketLaunchIcon, UserIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

export default function PopularSeasonIllustrator() {
  return (
    <div className="popular-season-illustrators flex flex-col gap-[40px] p-[30px] bg-white rounded-[12px] border border-neutral-300">
      {/* Baris Judul */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-[10px]">
          <div className="bg-red-500 text-white rounded-[4px] flex items-center justify-center w-[30px] h-[30px]">
            <RocketLaunchIcon width={18} height={18} weight="fill" />
          </div>
          <div className="font-sans-paragraph text-[20px] font-semibold leading-7 text-red-500">
            Ilustrator terpopuler musim ini
          </div>
        </div>
        <div className="font-sans-paragraph text-sm font-semibold text-red-400">
          Lihat selengkapnya
        </div>
      </div>

      {/* Baris avatar dan nama ilustrator */}
      <div className="profile-wrapper grid grid-cols-5">
        <div className="profile flex items-center gap-[10px]">
          {/* <Image
            src="/assets/luma-avatar.png"
            width={42}
            height={42}
            alt=""
            className="rounded-[4px] shrink-0"
          /> */}
          <div className="profile-avatar-empty w-[42px] h-[42px] flex justify-center items-center rounded-[4px] bg-white border border-neutral-300">
            <UserIcon
              width={32}
              height={32}
              weight="duotone"
              className="text-neutral-500"
            />
          </div>
          <div className="profile-details flex flex-col gap-[2px]">
            <div className="profile-name font-sans-paragraph font-medium text-[16px] leading-6 text-black">
              Arka Sketch
            </div>
            <div className="profile-monster-count font-sans-paragraph font-normal text-xs leading-6 text-neutral-500">
              122 Monster
            </div>
          </div>
        </div>
        <div className="profile items-center flex gap-[10px]">
          {/* <Image
            src="/assets/luma-avatar.png"
            width={42}
            height={42}
            alt=""
            className="rounded-[4px] shrink-0"
          /> */}
          <div className="profile-avatar-empty w-[42px] h-[42px] flex justify-center items-center rounded-[4px] bg-white border border-neutral-300">
            <UserIcon
              width={32}
              height={32}
              weight="duotone"
              className="text-neutral-500"
            />
          </div>
          <div className="profile-details flex flex-col gap-[2px]">
            <div className="profile-name font-sans-paragraph font-medium text-[16px] leading-6 text-black">
              Tama Draws
            </div>
            <div className="profile-monster-count font-sans-paragraph font-normal text-xs leading-6 text-neutral-500">
              100 Monster
            </div>
          </div>
        </div>
        <div className="profile items-center flex gap-[10px]">
          <Image
            src="/assets/luma-avatar.png"
            width={42}
            height={42}
            alt=""
            sizes="42px"
            className="rounded-[4px] shrink-0"
          />
          <div className="profile-details flex flex-col gap-[2px]">
            <div className="profile-name font-sans-paragraph font-medium text-[16px] leading-6 text-black">
              Luma Pixel
            </div>
            <div className="profile-monster-count font-sans-paragraph font-normal text-xs leading-6 text-neutral-500">
              98 Monster
            </div>
          </div>
        </div>
        <div className="profile items-center flex gap-[10px]">
          <Image
            src="/assets/inko-avatar.png"
            width={42}
            height={42}
            alt=""
            sizes="42px"
            className="rounded-[4px] shrink-0"
          />
          <div className="profile-details flex flex-col gap-[2px]">
            <div className="profile-name font-sans-paragraph font-medium text-[16px] leading-6 text-black">
              Inko Mori
            </div>
            <div className="profile-monster-count font-sans-paragraph font-normal text-xs leading-6 text-neutral-500">
              88 Monster
            </div>
          </div>
        </div>
        <div className="profile items-center flex gap-[10px]">
          {/* <Image
            src="/assets/luma-avatar.png"
            width={42}
            height={42}
            alt=""
            className="rounded-[4px] shrink-0"
          /> */}
          <div className="profile-avatar-empty w-[42px] h-[42px] flex justify-center items-center rounded-[4px] bg-white border border-neutral-300">
            <UserIcon
              width={32}
              height={32}
              weight="duotone"
              className="text-neutral-500"
            />
          </div>
          <div className="profile-details flex flex-col gap-[2px]">
            <div className="profile-name font-sans-paragraph font-medium text-[16px] leading-6 text-black">
              Ravelle
            </div>
            <div className="profile-monster-count font-sans-paragraph font-normal text-xs leading-6 text-neutral-500">
              70 Monster
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

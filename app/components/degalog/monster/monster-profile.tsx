import { LeafIcon, LightningIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

export default function MonsterProfile({
  monsterId,
  name,
  tags,
}: {
  monsterId: string;
  name: string;
  tags: string[];
}) {
  return (
    <div className="">
      <div className="monster-profile-top">
        <div className="monster-avatar-container relative w-[100px] h-[100px]">
          <div className="monster-labels-container absolute z-10">
            <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-grassElementLabel-bgColorSolid border border-grassElement-color">
              <LeafIcon className="w-[16px] h-[16px] text-grassElement-color" />
            </div>
            <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-lightningElementLabel-bgColorSolid border border-lightningElement-color">
              <LightningIcon className="w-[16px] h-[16px] text-lightningElement-color" />
            </div>
          </div>
          <Image
            src="/assets/arka-avatar.png"
            alt=""
            fill
            className="monster-avatar"
          />
        </div>
        <div className="monster-name-tag">
          <div className="monster-name">{name}</div>
          <div className="monster-main-tag">{monsterId}</div>
        </div>
      </div>
      <div className="monster-tags">
        {tags.map((tag, i) => (
          <div key={i} className="monster-tag">
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
}

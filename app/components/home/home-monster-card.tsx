import Image from "next/image";
import Link from "next/link";

import { MonsterWithDetails } from "@/app/types";
import { ElementBadge, type ElementKey } from "../ui/degamon-badge";

const NEW_WINDOW_DAYS = 30;

/** "new" within 30 days of release, "coming-soon" before the release date. */
export function getMonsterStatus(
  monster: MonsterWithDetails,
  now = Date.now(),
): "new" | "coming-soon" | null {
  if (!monster.releaseDate) return null;
  const diffDays =
    (now - new Date(monster.releaseDate).getTime()) / (1000 * 60 * 60 * 24);
  if (diffDays < 0) return "coming-soon";
  if (diffDays <= NEW_WINDOW_DAYS) return "new";
  return null;
}

export default function HomeMonsterCard({
  monster,
  onSelect,
}: {
  monster: MonsterWithDetails;
  onSelect?: (monster: MonsterWithDetails) => void;
}) {
  const status = getMonsterStatus(monster);
  return (
    <Link
      href={`/degalog/${monster.slug}`}
      onClick={() => onSelect?.(monster)}
      className="monster-card group flex w-full flex-col items-center gap-[20px] rounded-[16px] bg-[#f8f9fa] p-[20px] shadow-[0_0_8px_#0000000d] transition-transform duration-300 hover:-translate-y-1">
      <div className="monster-card-image relative flex h-[260px] w-full items-start overflow-hidden rounded-[12px] bg-neutral-100 p-[10px]">
        <Image
          src={monster.artsImage ?? ""}
          alt={monster.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 25vw"
          className="rounded-[12px] object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {status && (
          <span
            className={`relative z-10 rounded-2xl px-3 py-1 font-label text-sm leading-5 uppercase ${
              status === "new"
                ? "bg-red-50 text-red-500"
                : "bg-neutral-100 text-black"
            }`}>
            {status === "new" ? "Baru" : "Segera Hadir"}
          </span>
        )}
      </div>
      <div className="monster-card-details flex w-full flex-col gap-[16px]">
        <div className="flex items-center gap-[10px]">
          <p className="min-w-0 flex-1 font-sans-paragraph text-[24px] leading-8 font-bold text-black">
            {monster.name}
          </p>
          <div className="flex items-center justify-end">
            <ElementBadge
              size="lg"
              icon="only"
              element={monster.element.name as ElementKey}
            />
            {monster.additionalElement && (
              <ElementBadge
                size="lg"
                icon="only"
                className="-ml-1.5"
                element={monster.additionalElement.name as ElementKey}
              />
            )}
          </div>
        </div>
        <div className="flex flex-col gap-[10px]">
          <p className="font-sans-paragraph text-xs leading-4 font-medium text-black">
            Kelemahan
          </p>
          <div className="flex flex-wrap items-center gap-[6px]">
            {monster.weaknesses.length > 0 ? (
              monster.weaknesses.map((w) => (
                <ElementBadge
                  key={w.id}
                  size="lg"
                  badgeStyle="outlined"
                  element={w.name as ElementKey}
                />
              ))
            ) : (
              <span className="font-sans-paragraph text-xs text-neutral-500">
                Tidak ada kelemahan
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

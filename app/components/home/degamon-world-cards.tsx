import {
  ArchiveIcon,
  BookOpenTextIcon,
  CalendarCheckIcon,
  CompassRoseIcon,
  GameControllerIcon,
  MedalIcon,
  SketchLogoIcon,
  StorefrontIcon,
  SwordIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { DegamonWorldCardType } from "@/app/types";

const cards: DegamonWorldCardType[] = [
  {
    icon: BookOpenTextIcon,
    title: "Cerita Degamon",
    label: "Fitur Terbaru",
    isDisabled: false,
  },
  {
    icon: ArchiveIcon,
    title: "Koleksi Degamon",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: SketchLogoIcon,
    title: "Kelangkaan Barang",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: CompassRoseIcon,
    title: "Habitat Degamon",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: SwordIcon,
    title: "Arena Degamon",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: CalendarCheckIcon,
    title: "Event Series",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: StorefrontIcon,
    title: "Perdagangan",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: GameControllerIcon,
    title: "Minigame Degamon",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: MedalIcon,
    title: "Lencana",
    label: "Segera Hadir",
    isDisabled: true,
  },
];

export default function DegamonWorldCards() {
  return (
    <section className="degamon-world-cards">
      <div className="degamon-world-cards-grid-wrapper grid grid-cols-3 gap-[40px]">
        {cards.map((card) => {
          const Icon = card.icon;
          const bgRed = card.isDisabled ? "bg-red-200" : "bg-red-500";
          const textRed = card.isDisabled ? "text-red-200" : "text-red-500";

          return (
            <div
              key={card.title}
              className="degamon-world-card relative flex items-center h-[90px] px-[30px] rounded-[12px] bg-white border border-neutral-300">
              <div
                className={`absolute top-0 right-0 translate-x-3 -translate-y-2.5 w-fit px-[10px] py-[8px] rounded-[4px] ${bgRed} font-sans-paragraph font-semibold text-xs leading-3 text-white`}>
                {card.label}
              </div>
              <div className="flex items-center gap-[14px] lg:gap-[20px]">
                <div
                  className={`degamon-world-card-icon w-[30px] h-[30px] flex justify-center items-center rounded-[4px] ${bgRed}`}>
                  <Icon
                    width={16}
                    height={16}
                    weight="fill"
                    className="text-white lg:hidden"
                  />
                  <Icon
                    width={18}
                    height={18}
                    weight="fill"
                    className="text-white hidden lg:block"
                  />
                </div>
                <div
                  className={`degamon-world-card-text font-sans-paragraph font-semibold text-[18px] lg:text-[20px] leading-7 ${textRed}`}>
                  {card.title}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

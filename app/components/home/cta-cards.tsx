import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { DegamonButton } from "../ui/degamon-button";

// The gray side boxes bleed past the page edge (clipped by the wrapper) so they read as cut off.
const decorative =
  "hidden md:block rounded-[16px] bg-gradient-to-b from-neutral-200/0 to-neutral-200";
const bleedLeft = "md:-ml-[max(80px,calc((100vw-1536px)/2+80px))]";
const bleedRight = "md:-mr-[max(80px,calc((100vw-1536px)/2+80px))]";
const card =
  "flex flex-col items-center justify-center gap-[20px] rounded-[16px] p-[20px] md:p-[30px] shadow-[0_10px_15px_-3px_#0000001a,0_4px_6px_-2px_#0000000d]";

export default function CTACards() {
  return (
    <div className="cta-cards-section-bleed w-full overflow-x-clip">
      <div className="cta-cards-section-inner max-w-[1536px] mx-auto px-[20px] md:px-0 py-[20px]">
        <div className="cta-cards-grid grid grid-cols-1 md:grid-cols-4 gap-[20px]">
          <div
            className={`${decorative} ${bleedLeft} md:col-start-1 md:row-start-1 md:h-[216px]`}
          />
          <div
            className={`${decorative} ${bleedLeft} md:col-start-1 md:row-start-2`}
          />
          <div
            className={`${decorative} ${bleedRight} md:col-start-4 md:row-start-1 md:h-[216px]`}
          />
          <div
            className={`${decorative} ${bleedRight} md:col-start-4 md:row-start-2`}
          />

          <div
            className={`${card} bg-black md:col-start-2 md:row-start-1 md:h-[216px]`}
          >
            <p className="cta-card-text w-full text-center font-sans-paragraph text-[20px] md:text-[24px] leading-8 font-bold text-[#f8f9fa]">
              Ikuti Perkembangan Website Degamon
            </p>
            <DegamonButton asChild hierarchy="secondary-color" size="md">
              <Link
                href="https://whatsapp.com/channel/0029Vb6A7hFH5JLvy6mJ5a3w"
                target="_blank"
              >
                Gabung Saluran Whatsapp
                <ArrowUpRightIcon size={20} />
              </Link>
            </DegamonButton>
          </div>

          <div
            className={`${card} bg-blue-500 md:col-start-3 md:row-start-1 md:h-[216px]`}
          >
            <p className="cta-card-text w-full text-center font-sans-paragraph text-[20px] md:text-[24px] leading-8 font-bold text-[#f8f9fa]">
              Desain Degamon unikmu, biarkan dunia membelinya!
            </p>
            <DegamonButton
              hierarchy="secondary-color"
              size="md"
              disabled
              trailingIcon={<ArrowUpRightIcon size={20} />}
            >
              Mulai Berkreasi
            </DegamonButton>
          </div>

          <div
            className={`${card} bg-red-500 md:col-span-2 md:col-start-2 md:row-start-2`}
          >
            <div className="cta-card-text-wrapper flex w-full flex-col items-center gap-[6px]">
              <p className="cta-card-text w-full text-center font-sans-paragraph text-[24px] md:text-[30px] leading-8 md:leading-[38px] font-bold text-[#f8f9fa]">
                Buat dan Kumpulkan Monster Favoritmu
              </p>
              <p className="cta-card-subtext w-full text-center font-sans-paragraph text-sm leading-5 font-semibold text-[#f8f9fa]/80">
                Degamon menyatukan seni dan kreator dalam satu platform
              </p>
            </div>
            <DegamonButton
              hierarchy="secondary-color"
              size="md"
              disabled
              trailingIcon={<ArrowUpRightIcon size={20} />}
            >
              Mulai Kumpulkan
            </DegamonButton>
          </div>
        </div>
      </div>
    </div>
  );
}

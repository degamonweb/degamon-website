// chose-monster.tsx
import ChoseYourMonster from "./chose-your-monster";
import ChoseYourMonsterSwiper from "./chose-your-monster-swiper";
import RunningText from "./running-text";

export default function ChoseMonster() {
  return (
    <>
      <section
        id="choose-monster"
        className="choose-monster-section pt-[50px] flex flex-col gap-[50px]">
        {/* Teks berjalan */}
        <RunningText bgColor="red" text="Berburu Monster, Mulai Sekarang!" />

        {/* Konten Utama */}
        <div className="content-section px-[20px] md:px-[40px]">
          <div className="content-subsection max-w-[1536px] mx-auto flex flex-col gap-[32px] md:gap-[40px]">
            <ChoseYourMonster />
            <ChoseYourMonsterSwiper />
          </div>
        </div>
      </section>
    </>
  );
}

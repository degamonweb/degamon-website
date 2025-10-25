import { StarFourIcon } from "@phosphor-icons/react/dist/ssr";
import DegamonWorldCards from "./degamon-world-cards";
import RunningText from "./running-text";

export default function FindDegamonWorld() {
  return (
    <section className="find-degamon-world-section pt-[50px] flex flex-col gap-[50px]">
      {/* Teks berjalan */}
      <RunningText
        bgColor="blue"
        text="Temukan Dunia Degamon: Koleksi, Bertarung, Menang! Login untuk
                  Memulai."
        textRepeatCount={5}
      />

      {/* Konten Utama */}
      <div className="content-section px-[40px]">
        <div className="content-subsection max-w-[1536px] mx-auto flex flex-col gap-[40px]">
          <DegamonWorldCards />
        </div>
      </div>
    </section>
  );
}

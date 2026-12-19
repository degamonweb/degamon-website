import DegamonWorldCards from "./degamon-world-cards";
import RunningText from "./running-text";

export default function FindDegamonWorld() {
  return (
    <>
      {/* Teks berjalan */}
      <RunningText
        bgColor="blue"
        pixel
        text="Beberapa Fitur yang Akan Hadir"
        textRepeatCount={5}
      />

      {/* Konten Utama */}
      <div className="content-section px-[16px] md:px-[clamp(24px,4.2vw,40px)]">
        <div className="content-subsection max-w-[1536px] mx-auto flex flex-col gap-[40px]">
          <DegamonWorldCards />
        </div>
      </div>
    </>
  );
}

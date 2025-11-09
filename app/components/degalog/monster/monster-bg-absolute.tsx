import Image from "next/image";

export default function MonsterBgAbsolute() {
  return (
    <div className="monster-bg-absolute-container hidden md:block absolute -z-10 w-[560px] lg:w-[768px] aspect-[768/615] top-0 right-0 translate-x-[20%] lg:-translate-y-[15%]">
      <Image
        src="/assets/degalog/monster/monster-bg.png"
        alt=""
        fill
        className="monster-bg-absolute"
      />
    </div>
  );
}

import { Degamon, MonsterWithDetails } from "@/app/types";
import { degamonData } from "@/lib/degamonData";
import { formatMonsterNumber } from "@/lib/utils";
import Image from "next/image";

export default function MonsterBgAbsolute({
  monster,
}: {
  monster: MonsterWithDetails;
}) {
  console.log(monster);

  if (!monster || !monster.image) {
    return null; // or a placeholder image
  }

  return (
    <div className="monster-bg-absolute-container hidden md:block absolute -z-10 w-[560px] lg:w-[768px] aspect-[768/615] top-0 right-0 translate-x-[20%] lg:-translate-y-[15%]">
      {/* <Image src={monster.image} alt="" fill className="monster-bg-absolute" /> */}
    </div>
  );
}

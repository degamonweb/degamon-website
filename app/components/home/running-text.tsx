import { StarFourIcon } from "@phosphor-icons/react/dist/ssr";

export default function RunningText({
  bgColor,
  text,
  textRepeatCount = 10,
  pixel = false,
}: {
  bgColor: "red" | "blue";
  text: string;
  textRepeatCount?: number;
  /** Jersey 10 uppercase style from the redesign. */
  pixel?: boolean;
}) {
  const bgClassName = bgColor === "red" ? "bg-red-500" : "bg-blue-500";
  return (
    <div
      className={`running-text-section ${bgClassName} text-white overflow-hidden whitespace-nowrap relative py-[20px]`}>
      <div className="animate-marquee w-fit flex items-center gap-[30px]">
        {Array(textRepeatCount)
          .fill(null)
          .map((_, i) => (
            <div key={i} className="flex items-center gap-[30px]">
              <StarFourIcon
                weight="fill"
                className="w-[26px] lg:w-[32px] h-[26px] lg:h-[32px]"
              />
              <span
                className={
                  pixel
                    ? "font-pixel-headline text-[30px] leading-[38px] uppercase"
                    : "font-sans-paragraph text-[20px] leading-7 font-semibold"
                }>
                {text}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}

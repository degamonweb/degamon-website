// app/components/home/worlds-elements-skeleton.tsx

export default function WorldsElementsSkeleton() {
  return (
    <div className="worlds-elements-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px] max-w-[1100px]">
      {Array.from({ length: 9 }).map((_, index) => (
        <div
          key={index}
          className="worlds-element-card flex flex-col gap-[20px] lg:gap-[10px] p-[20px] rounded-[12px] border-[1px] bg-neutral-100 border-neutral-200 animate-pulse">
          {/* Label */}
          <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] border-[1px] bg-neutral-200 border-neutral-300">
            <div className="w-[16px] h-[16px] bg-neutral-300 rounded-full"></div>
            <div className="w-[80px] h-[16px] bg-neutral-300 rounded-md"></div>
          </div>
          {/* Description */}
          <div className="worlds-element-description flex flex-col gap-2">
            <div className="w-full h-[14px] bg-neutral-300 rounded-md"></div>
            <div className="w-full h-[14px] bg-neutral-300 rounded-md"></div>
            <div className="w-1/2 h-[14px] bg-neutral-300 rounded-md"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

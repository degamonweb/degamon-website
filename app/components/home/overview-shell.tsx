import { cn } from "@/lib/utils";

/**
 * Notched outline from Figma "overviewShapeBg": a top tab, a middle divider
 * (two open slots joined by a bridge with a hole) and a bottom tab.
 * Edge pieces are SVG (stretched horizontally only); bodies are plain divs so
 * the height follows the content.
 */
const STROKE = "#d4d4d4";
const FILL = "#f8f9fa";

const capFill =
  "M2 64C2 57.3726 7.37258 52 14 52H108.755C112.547 52 116.117 50.2073 118.381 47.1652L148.401 6.83482C150.666 3.79269 154.235 2 158.027 2H1045.97C1049.77 2 1053.33 3.79269 1055.6 6.83482L1085.62 47.1652C1087.88 50.2073 1091.45 52 1095.24 52H1190C1196.63 52 1202 57.3726 1202 64V64H2Z";
const capStroke = capFill.replace("V64H2Z", "");

/** Native width of the Figma shape; wider shells keep the notch at this size. */
const SHAPE_W = 1204;

/** Width (in shape units) of each rounded outer corner; it must never stretch. */
const CORNER_W = 14;

/**
 * Draws one Figma edge shape as five horizontal slices: corner | flat edge |
 * middle (notches) | flat edge | corner. Once the shell is wider than SHAPE_W
 * only the flat edges grow, so corners and notches keep their native size.
 * Below SHAPE_W all slices scale together, like a single stretched SVG.
 */
function SlicedShape({
  height,
  side,
  className,
  children,
}: {
  height: number;
  /** Native width (in shape units) of each side (corner + flat edge). */
  side: number;
  className: string;
  children: React.ReactNode;
}) {
  const scaled = (w: number) => `calc(${w / SHAPE_W} * min(100%, ${SHAPE_W}px))`;
  const slice = (x: number, w: number, width?: string) => (
    <svg
      aria-hidden="true"
      viewBox={`${x} 0 ${w} ${height}`}
      preserveAspectRatio="none"
      className={cn("block h-full", !width && "min-w-0 flex-1")}
      style={width ? { width, flex: "none" } : undefined}>
      {children}
    </svg>
  );
  const extra = "max(0px, (100% - 1204px) / 2)";
  const flatW = `calc(${(side - CORNER_W) / SHAPE_W} * min(100%, ${SHAPE_W}px) + ${extra})`;
  return (
    <div className={cn("flex w-full", className)}>
      {slice(0, CORNER_W, scaled(CORNER_W))}
      {slice(CORNER_W, side - CORNER_W, flatW)}
      {slice(side, SHAPE_W - 2 * side)}
      {slice(SHAPE_W - side, side - CORNER_W, flatW)}
      {slice(SHAPE_W - CORNER_W, CORNER_W, scaled(CORNER_W))}
    </div>
  );
}

/**
 * The cap's slanted ends sit directly under the hero's bottom corner notches:
 * each end slice is as wide as the hero corner svg (74 / 126 / 159px per size,
 * see NOTCH_SETS in hero-bg.tsx) and only the long flat top between them stretches.
 */
const CAP_END = 159;

function Cap({ flip }: { flip?: boolean }) {
  const paths = (
    <>
      <path d={capFill} fill={FILL} />
      <path d={capStroke} fill="none" stroke={STROKE} strokeWidth="2" />
    </>
  );
  const end = "block h-full shrink-0 w-[74px] md:w-[126px] lg:w-[159px]";
  return (
    <div
      aria-hidden="true"
      className={cn("flex w-full h-[40px] md:h-[64px]", flip && "-scale-y-100")}>
      <svg viewBox={`0 0 ${CAP_END} 64`} preserveAspectRatio="none" className={end}>
        {paths}
      </svg>
      <svg
        viewBox={`${CAP_END} 0 ${SHAPE_W - 2 * CAP_END} 64`}
        preserveAspectRatio="none"
        className="block h-full min-w-0 flex-1">
        {paths}
      </svg>
      <svg
        viewBox={`${SHAPE_W - CAP_END} 0 ${CAP_END} 64`}
        preserveAspectRatio="none"
        className={end}>
        {paths}
      </svg>
    </div>
  );
}

const leftDiag =
  "M334.338 12C342.111 12 346.912 20.48 342.913 27.14L324.913 57.14C323.106 60.16 319.851 62 316.338 62";
const rightDiag =
  "M869.662 12C861.889 12 857.088 20.48 861.087 27.14L879.087 57.14C880.894 60.16 884.149 62 887.662 62";
const hole =
  "M447.662 12C444.149 12 440.894 13.84 439.087 16.86L421.087 46.86C417.088 53.52 421.889 62 429.662 62H774.338C782.111 62 786.912 53.52 782.913 46.86L764.913 16.86C763.106 13.84 759.851 12 756.338 12Z";

function Divider() {
  return (
    <SlicedShape height={74} side={300} className="h-[40px] md:h-[74px]">
      {/* white areas */}
      <path
        d="M2 0H1202C1202 6.63 1196.63 12 1190 12H14C7.37 12 2 6.63 2 0Z"
        fill={FILL}
      />
      <path
        d="M2 74H1202C1202 67.37 1196.63 62 1190 62H14C7.37 62 2 67.37 2 74Z"
        fill={FILL}
      />
      <path
        fillRule="evenodd"
        fill={FILL}
        d={`M334.338 0V12C342.111 12 346.912 20.48 342.913 27.14L324.913 57.14C323.106 60.16 319.851 62 316.338 62V74H887.662V62C884.149 62 880.894 60.16 879.087 57.14L861.087 27.14C857.088 20.48 861.889 12 869.662 12V0Z ${hole}`}
      />
      {/* outlines */}
      <g fill="none" stroke={STROKE} strokeWidth="2">
        <path d="M2 0C2 6.63 7.37 12 14 12H334.338" />
        <path d="M1202 0C1202 6.63 1196.63 12 1190 12H869.662" />
        <path d="M2 74C2 67.37 7.37 62 14 62H316.338" />
        <path d="M1202 74C1202 67.37 1196.63 62 1190 62H887.662" />
        <path d={leftDiag} />
        <path d={rightDiag} />
        <path d={hole} />
      </g>
    </SlicedShape>
  );
}

export default function OverviewShell({
  top,
  bottom,
}: {
  top: React.ReactNode;
  bottom: React.ReactNode;
}) {
  const body =
    "bg-[#f8f9fa] border-x-2 border-neutral-300 mx-0";
  return (
    <div className="overview-shell w-full">
      <Cap />
      <div className={body}>{top}</div>
      <Divider />
      <div className={body}>{bottom}</div>
      <Cap flip />
    </div>
  );
}

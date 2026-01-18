import React from "react";

type GlowConfig = {
  id: string;
  top: string;
  left?: string;
  right?: string;
  color: "red" | "blue";
  radiusInner: string;
  radiusOuter: string;
  mobileHidden?: boolean;
  desktopHidden?: boolean;
  desktopOnly?: boolean;
};

// Data coordinates extracted from the original CSS
const glows: GlowConfig[] = [
  // 1. Hero Top Left
  {
    id: "hero-tl",
    top: "0px",
    left: "0px",
    color: "red",
    radiusInner: "200px",
    radiusOuter: "700px",
  },
  // 2. Hero Left Down
  {
    id: "hero-ld",
    top: "480px",
    left: "0px",
    color: "blue",
    radiusInner: "100px",
    radiusOuter: "550px",
  },
  // 3. Hero-Overview Right 1
  {
    id: "ho-r1",
    top: "650px",
    right: "0px",
    color: "red",
    radiusInner: "100px",
    radiusOuter: "400px",
  },
  // 4. Hero-Overview Right 2
  {
    id: "ho-r2",
    top: "950px",
    right: "0px",
    color: "blue",
    radiusInner: "100px",
    radiusOuter: "550px",
  },
  // 5. Overview Left 1
  {
    id: "ov-l1",
    top: "1600px",
    left: "0px",
    color: "blue",
    radiusInner: "100px",
    radiusOuter: "650px",
  },
  // 6. Overview Left 2
  {
    id: "ov-l2",
    top: "2000px",
    left: "0px",
    color: "red",
    radiusInner: "100px",
    radiusOuter: "450px",
  },
  // 7. Overview-Choose Left
  {
    id: "oc-l",
    top: "3200px",
    left: "0px",
    color: "blue",
    radiusInner: "300px",
    radiusOuter: "800px",
  },
  // 8. Choose-Popular Right
  {
    id: "cp-r",
    top: "4500px",
    right: "0px",
    color: "red",
    radiusInner: "300px",
    radiusOuter: "600px",
  },
  // 9. Popular Degamon Left
  {
    id: "pd-l",
    top: "5300px",
    left: "0px",
    color: "blue",
    radiusInner: "300px",
    radiusOuter: "900px",
  },
  // 10. Popular Illustrators Right
  {
    id: "pi-r",
    top: "6200px",
    right: "0px",
    color: "red",
    radiusInner: "300px",
    radiusOuter: "600px",
  },
  // 11. Extra Desktop Only Bottom
  {
    id: "extra-btm",
    top: "7100px",
    left: "0px",
    color: "red",
    radiusInner: "300px",
    radiusOuter: "1000px",
    desktopOnly: true,
  },
];

const COLORS = {
  red: "rgba(238, 122, 131, 0.2)",
  blue: "rgba(123, 174, 255, 0.2)",
  fade: "rgba(248, 249, 250, 0.03)",
};

export default function BackgroundGlows() {
  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-[-1]">
      {glows.map((glow) => {
        const size = parseInt(glow.radiusOuter) * 2 + "px";
        const colorVal = COLORS[glow.color];
        
        // CSS Radial Gradient
        const background = `radial-gradient(circle, ${colorVal} ${glow.radiusInner}, ${COLORS.fade} ${glow.radiusOuter})`;

        return (
          <div
            key={glow.id}
            className={`absolute ${glow.desktopOnly ? "hidden md:block" : ""}`}
            style={{
              top: glow.top,
              left: glow.left,
              right: glow.right,
              width: size,
              height: size,
              background: background,
              transform: `translate(${glow.left ? "-50%" : "50%"}, -50%)`,
              willChange: "transform", // Hint for browser optimization
            }}
          />
        );
      })}
    </div>
  );
}

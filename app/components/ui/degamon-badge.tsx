import * as React from "react";

import {
  AbyssElementIcon,
  FlameElementIcon,
  FlashElementIcon,
  GeoElementIcon,
  LiquidElementIcon,
  MetalElementIcon,
  MindElementIcon,
  NatureElementIcon,
  NeutralElementIcon,
} from "./element-icons";
import { cn } from "@/lib/utils";

type BadgeSize = "sm" | "lg";
type BadgeStyle = "filled" | "outlined";

const badgeSize: Record<BadgeSize, string> = {
  sm: "px-3 py-[2px] text-sm leading-5",
  lg: "px-[18px] py-[6px] text-sm leading-4",
};

type DegamonBadgeProps = React.ComponentProps<"span"> & {
  size?: BadgeSize;
  badgeStyle?: BadgeStyle;
  icon?: React.ReactNode;
};

/** Gray label badge (VT323, uppercase). */
function DegamonBadge({
  size = "lg",
  badgeStyle = "filled",
  icon,
  className,
  children,
  ...props
}: DegamonBadgeProps) {
  return (
    <span
      data-slot="degamon-badge"
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-2xl border border-neutral-500 font-label uppercase text-neutral-500",
        badgeStyle === "filled" ? "bg-neutral-300" : "bg-transparent",
        badgeSize[size],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </span>
  );
}

export type ElementKey =
  | "fire"
  | "water"
  | "ground"
  | "lightning"
  | "colorless"
  | "grass"
  | "darkness"
  | "steel"
  | "psychic";

export const ELEMENT_LABELS: Record<ElementKey, string> = {
  fire: "Flame",
  water: "Liquid",
  ground: "Geo",
  lightning: "Flash",
  colorless: "Neutral",
  grass: "Nature",
  darkness: "Abyss",
  steel: "Metal",
  psychic: "Mind",
};

/** Nama elemen (huruf kecil) diganti nama dari desain, untuk opsi filter. */
function withElementLabels<
  T extends { name: string; indonesian_name: string },
>(elements: T[]): T[] {
  return elements.map((element) => ({
    ...element,
    indonesian_name:
      ELEMENT_LABELS[element.name as ElementKey]?.toLowerCase() ??
      element.indonesian_name,
  }));
}

// Tailwind needs full static class names, so each element is listed explicitly.
const ELEMENT_STYLES: Record<
  ElementKey,
  { filled: string; outlined: string; Icon: React.ElementType }
> = {
  fire: {
    filled: "bg-fireElementLabel-bgColorSolid text-fireElement-color",
    outlined: "border-fireElement-color/30 bg-fireElementLabel-bgColorSolid text-fireElement-color",
    Icon: FlameElementIcon,
  },
  water: {
    filled: "bg-waterElementLabel-bgColorSolid text-waterElement-color",
    outlined: "border-waterElement-color/30 bg-waterElementLabel-bgColorSolid text-waterElement-color",
    Icon: LiquidElementIcon,
  },
  ground: {
    filled: "bg-groundElementLabel-bgColorSolid text-groundElement-color",
    outlined: "border-groundElement-color/30 bg-groundElementLabel-bgColorSolid text-groundElement-color",
    Icon: GeoElementIcon,
  },
  lightning: {
    filled: "bg-lightningElementLabel-bgColorSolid text-lightningElement-color",
    outlined: "border-lightningElement-color/30 bg-lightningElementLabel-bgColorSolid text-lightningElement-color",
    Icon: FlashElementIcon,
  },
  colorless: {
    filled: "bg-colorlessElementLabel-bgColorSolid text-colorlessElement-color",
    outlined: "border-colorlessElement-color/30 bg-colorlessElementLabel-bgColorSolid text-colorlessElement-color",
    Icon: NeutralElementIcon,
  },
  grass: {
    filled: "bg-grassElementLabel-bgColorSolid text-grassElement-color",
    outlined: "border-grassElement-color/30 bg-grassElementLabel-bgColorSolid text-grassElement-color",
    Icon: NatureElementIcon,
  },
  darkness: {
    filled: "bg-darknessElementLabel-bgColorSolid text-darknessElement-color",
    outlined: "border-darknessElement-color/30 bg-darknessElementLabel-bgColorSolid text-darknessElement-color",
    Icon: AbyssElementIcon,
  },
  steel: {
    filled: "bg-steelElementLabel-bgColorSolid text-steelElement-color",
    outlined: "border-steelElement-color/30 bg-steelElementLabel-bgColorSolid text-steelElement-color",
    Icon: MetalElementIcon,
  },
  psychic: {
    filled: "bg-psychicElementLabel-bgColorSolid text-psychicElement-color",
    outlined: "border-psychicElement-color/30 bg-psychicElementLabel-bgColorSolid text-psychicElement-color",
    Icon: MindElementIcon,
  },
};

type ElementBadgeProps = Omit<React.ComponentProps<"span">, "children"> & {
  element: ElementKey;
  badgeStyle?: BadgeStyle;
  /** `left` shows icon + label, `only` shows just the icon. */
  icon?: "left" | "only";
  size?: "md" | "lg";
};

function ElementBadge({
  element,
  badgeStyle = "filled",
  icon = "left",
  size = "md",
  className,
  ...props
}: ElementBadgeProps) {
  const { Icon, filled, outlined } = ELEMENT_STYLES[element];
  const label = ELEMENT_LABELS[element];

  return (
    <span
      data-slot="element-badge"
      className={cn(
        "inline-flex items-center justify-center gap-1 rounded-2xl border border-transparent font-label text-sm leading-5 uppercase",
        icon === "only"
          ? size === "lg"
            ? "p-2"
            : "p-1"
          : size === "lg"
            ? "py-1 pr-2.5 pl-3"
            : "py-[2px] pr-2 pl-2.5",
        badgeStyle === "filled" ? filled : outlined,
        className,
      )}
      {...(icon === "only" ? { "aria-label": label, role: "img" } : {})}
      {...props}
    >
      <Icon size={12} aria-hidden="true" />
      {icon === "left" && label}
    </span>
  );
}

export { DegamonBadge, ElementBadge, withElementLabels };

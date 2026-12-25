import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Button for the redesigned home page ("Component Degamon" > Buttons/Button).
 * Kept separate from the shadcn `Button` in ./button.tsx, which other pages use.
 */
const degamonButtonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border font-sans-paragraph font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-red-500/40 disabled:pointer-events-none aria-disabled:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      hierarchy: {
        primary:
          "border-red-500 bg-red-500 text-white hover:border-red-600 hover:bg-red-600 disabled:border-red-200 disabled:bg-red-200 aria-disabled:border-red-200 aria-disabled:bg-red-200",
        outline:
          "border-red-500 bg-transparent text-red-500 hover:bg-red-50 hover:text-red-600",
        "secondary-color":
          "border-red-50 bg-red-50 text-red-500 hover:text-red-700 disabled:text-red-200 aria-disabled:text-red-200",
        "link-color":
          "border-red-50 bg-red-50 text-red-500 hover:border-red-100 hover:text-red-600 disabled:border-neutral-100 disabled:bg-neutral-100 disabled:text-neutral-300 aria-disabled:border-neutral-100 aria-disabled:bg-neutral-100 aria-disabled:text-neutral-300",
      },
      /**
       * Figma "Trailing" hover: the trailing icon detaches into its own attached segment.
       * Pair with <DegamonSplitContent>; the segments draw the background and border.
       */
      split: {
        true: "group/btn items-stretch gap-0 shadow-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.05)] border-transparent bg-transparent hover:border-transparent hover:bg-transparent disabled:bg-transparent aria-disabled:bg-transparent",
        false: "",
      },
      size: {
        sm: "px-3.5 py-[7px] text-sm leading-[20px]",
        md: "px-4 py-[9px] text-sm leading-[20px]",
        lg: "px-[18px] py-[11px] text-base leading-[24px]",
        xl: "px-5 py-[13px] text-base leading-[24px]",
        // Home hero CTAs: Figma md/sm (px-14, py-13, 14px text); grows to `xl` from lg.
        // Home monster card slider/detail: Figma 14px text, px-14 py-13 at every width.
        card: "px-3.5 py-[13px] text-sm leading-[20px]",
        hero: "px-3.5 py-[13px] text-sm leading-[20px] lg:px-5 lg:text-base lg:leading-[24px]",
      },
      iconOnly: {
        true: "",
        false: "",
      },
      glow: {
        true: "shadow-[0_0_24px_rgba(230,57,70,0.6)]",
        false: "",
      },
    },
    compoundVariants: [
      { split: true, className: "p-0" },
      // Drop-shadow follows the real shape, so the notch between the segments stays clean.
      {
        split: true,
        glow: true,
        // Figma: drop-shadow 0 0 9px + base shadow 0 0 18px 2px, both #e63946.
        className:
          "shadow-none [filter:drop-shadow(0_0_9px_#e63946)_drop-shadow(0_0_18px_#e63946)]",
      },
      { iconOnly: true, size: "sm", className: "p-[7px]" },
      { iconOnly: true, size: "md", className: "p-[9px]" },
      { iconOnly: true, size: "lg", className: "p-[13px]" },
      { iconOnly: true, size: "xl", className: "p-[15px]" },
      { iconOnly: true, size: "hero", className: "p-[15px]" },
      { iconOnly: true, size: "card", className: "p-[8px]" },
    ],
    defaultVariants: {
      hierarchy: "primary",
      size: "md",
      iconOnly: false,
      glow: false,
      split: false,
    },
  },
);

const splitSizes = {
  sm: { label: "py-[7px] pl-3.5", icon: "py-[7px] pr-5", iconHover: "group-hover/btn:px-2" },
  md: { label: "py-[9px] pl-4", icon: "py-[9px] pr-5", iconHover: "group-hover/btn:px-2.5" },
  lg: { label: "py-[11px] pl-[18px]", icon: "py-[11px] pr-5", iconHover: "group-hover/btn:px-3" },
  xl: { label: "py-[13px] pl-5", icon: "py-[13px] pr-5", iconHover: "group-hover/btn:px-3.5" },
  hero: {
    label: "py-[13px] pl-3.5 lg:pl-5",
    icon: "py-[13px] pr-3.5 lg:pr-5",
    iconHover: "group-hover/btn:px-3.5",
  },
} as const;

const splitSegment =
  "flex items-center border border-red-500 bg-red-500 transition-[padding,border-radius,border-color,background-color] duration-200 group-hover/btn:border-red-600 group-hover/btn:bg-red-600 motion-reduce:transition-none";

/**
 * Content for `<DegamonButton split>`: looks like one pill, and on hover the trailing icon
 * separates into its own rounded segment (Figma Buttons/Button > Hover > Primary > Trailing).
 */
function DegamonSplitContent({
  size = "xl",
  icon,
  children,
}: {
  size?: "sm" | "md" | "lg" | "xl" | "hero";
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  const s = splitSizes[size];
  return (
    <>
      <span
        className={cn(
          splitSegment,
          s.label,
          "rounded-l-lg border-r-0 pr-2 group-hover/btn:rounded-lg group-hover/btn:border-r group-hover/btn:pr-5",
        )}>
        {children}
      </span>
      <span
        className={cn(
          splitSegment,
          "rounded-r-lg border-l-0 pl-0 group-hover/btn:rounded-lg group-hover/btn:border-l",
          s.icon,
          s.iconHover,
        )}>
        {icon}
      </span>
    </>
  );
}

type DegamonButtonProps = React.ComponentProps<"button"> &
  Omit<VariantProps<typeof degamonButtonVariants>, "iconOnly"> & {
    asChild?: boolean;
    /** Phosphor icon element shown before the label. */
    leadingIcon?: React.ReactNode;
    /** Phosphor icon element shown after the label. */
    trailingIcon?: React.ReactNode;
    /** Render only the icon (pass it via `leadingIcon`). Needs `aria-label`. */
    iconOnly?: boolean;
  };

function DegamonButton({
  className,
  hierarchy,
  size,
  glow,
  split,
  iconOnly = false,
  asChild = false,
  leadingIcon,
  trailingIcon,
  children,
  ...props
}: DegamonButtonProps) {
  const classes = cn(
    degamonButtonVariants({ hierarchy, size, glow, split, iconOnly }),
    className,
  );

  if (asChild) {
    return (
      <Slot data-slot="degamon-button" className={classes} {...props}>
        {children}
      </Slot>
    );
  }

  return (
    <button data-slot="degamon-button" className={classes} {...props}>
      {leadingIcon}
      {!iconOnly && children}
      {!iconOnly && trailingIcon}
    </button>
  );
}

export { DegamonButton, DegamonSplitContent, degamonButtonVariants };

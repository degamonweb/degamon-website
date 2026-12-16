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
        "secondary-color":
          "border-red-50 bg-red-50 text-red-500 hover:text-red-700 disabled:text-red-200 aria-disabled:text-red-200",
        "link-color":
          "border-red-50 bg-red-50 text-red-500 hover:border-red-100 hover:text-red-600 disabled:border-neutral-100 disabled:bg-neutral-100 disabled:text-neutral-300 aria-disabled:border-neutral-100 aria-disabled:bg-neutral-100 aria-disabled:text-neutral-300",
      },
      size: {
        sm: "px-3.5 py-[7px] text-sm leading-[20px]",
        md: "px-4 py-[9px] text-sm leading-[20px]",
        lg: "px-[18px] py-[11px] text-base leading-[24px]",
        xl: "px-5 py-[13px] text-base leading-[24px]",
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
      { iconOnly: true, size: "sm", className: "p-[7px]" },
      { iconOnly: true, size: "md", className: "p-[9px]" },
      { iconOnly: true, size: "lg", className: "p-[13px]" },
      { iconOnly: true, size: "xl", className: "p-[15px]" },
    ],
    defaultVariants: {
      hierarchy: "primary",
      size: "md",
      iconOnly: false,
      glow: false,
    },
  },
);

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
  iconOnly = false,
  asChild = false,
  leadingIcon,
  trailingIcon,
  children,
  ...props
}: DegamonButtonProps) {
  const classes = cn(
    degamonButtonVariants({ hierarchy, size, glow, iconOnly }),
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

export { DegamonButton, degamonButtonVariants };

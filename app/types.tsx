import type { Icon } from "@phosphor-icons/react";

export type WorldsElementType = {
  name: string;
  description: string;
  icon: Icon;
  bgClassName: string;
  borderClassName: string;
  textLabelClassName: string;
};

export type DegamonWorldCardType = {
  icon: Icon;
  title: string;
  label: string;
  isDisabled: boolean;
};

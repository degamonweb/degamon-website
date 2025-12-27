import { getElementProps } from "@/lib/elementUtils";
import { cn } from "@/lib/utils";
import { MonsterElementName } from "@/types";

interface MonsterWeaknessElementProps {
  elementName: MonsterElementName;
}

export default function MonsterWeaknessElement({
  elementName,
}: MonsterWeaknessElementProps) {
  const elementProps = getElementProps(elementName as MonsterElementName);

  if (!elementProps) {
    return null; // Or render a placeholder for unknown elements
  }

  const IconComponent = elementProps.icon;

  return (
    <div
      className={cn(
        "worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px]",
        elementProps.bgColorClass
      )}>
      <IconComponent
        width={16}
        height={16}
        className={elementProps.textColorClass}
      />
      <span
        className={cn(
          "font-sans-paragraph text-xs leading-4 font-medium",
          elementProps.textColorClass
        )}>
        {elementProps.label || elementName}
      </span>
    </div>
  );
}

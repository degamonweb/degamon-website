import { getElementProps } from "@/lib/elementUtils";
import { cn } from "@/lib/utils";
import { MonsterElementName } from "@/app/types";

interface MonsterElementProps {
  elementName: MonsterElementName;
}

export default function MonsterElement({ elementName }: MonsterElementProps) {
  const elementProps = getElementProps(elementName);

  if (!elementProps) {
    return null; // Or render a placeholder for unknown/empty elements
  }

  const IconComponent = elementProps.icon;

  return (
    <div
      className={cn(
        "complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center border",
        elementProps.bgColorClass,
        elementProps.borderColorClass
      )}>
      <IconComponent
        width={16}
        height={16}
        className={elementProps.textColorClass}
      />
    </div>
  );
}

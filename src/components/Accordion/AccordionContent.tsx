import { useAccordionContext } from "./Accordion";

import { useAccordionItemContext } from "./AccordionItem";
import { AccordionProps } from "../../types/patterns";

export default function AccordionContent({
  children,
  className,
}: AccordionProps) {
  const { openItemId } = useAccordionContext();
  const id = useAccordionItemContext();

  const isOpen = openItemId === id;
  return (
    <div
      className={
        isOpen ? `${className ?? ""} open` : `${className ?? ""} close`
      }
    >
      {children}
    </div>
  );
}

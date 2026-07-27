import { useAccordionContext } from "./Accordion";

import { useAccordionItemContext } from "./AccordionItem";
import { AccordionProps } from "../../types/patterns";

export default function AccordionTitle({
  children,
  className,
}: AccordionProps) {
  const { toggleItem } = useAccordionContext();
  const id = useAccordionItemContext();

  function handleClick() {
    toggleItem(id);
  }
  return (
    <h3 className={className} onClick={handleClick}>
      {children}
    </h3>
  );
}

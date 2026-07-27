import { createContext, useContext } from "react";

import { AccordionProps } from "../../types/patterns";

const AccordionItemContext = createContext<string | undefined>(undefined);

export function useAccordionItemContext() {
  const ctx = useContext(AccordionItemContext);

  if (ctx === undefined) {
    throw new Error(
      "Accordion-item related components must be wrapped by <AccordionItemContext></AccordionItemContext>",
    );
  }

  return ctx;
}

export default function AccordionItem({
  id,
  children,
  className,
}: AccordionProps) {
  return (
    <AccordionItemContext.Provider value={id}>
      <li className={className}>{children}</li>
    </AccordionItemContext.Provider>
  );
}

import { createContext, useContext, useState } from "react";
import AccordionItem from "./AccordionItem";
import AccordionTitle from "./AccordionTitle";
import AccordionContent from "./AccordionContent";

interface AccordionProps {
  className: string;
  children: React.ReactNode;
  title?: string;
}

interface AccordionContextValue {
  openItemId: string | null;
  toggleItem: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextValue>({
  openItemId: null,
  toggleItem: () => {},
});

export function useAccordionContext() {
  const ctx = useContext(AccordionContext);

  if (!ctx) {
    throw new Error(
      "Accordion-related components must be wrapped by <Accordion></Accordion>",
    );
  }

  return ctx;
}

export default function Accordion({ children, className }: AccordionProps) {
  const [openItemId, setOpenItemId] = useState<string | null>(null);

  function toggleItem(id: string) {
    setOpenItemId((prevId) => (prevId === id ? null : id));
  }

  const contextValue = {
    openItemId,
    toggleItem,
  };

  return (
    <AccordionContext.Provider value={contextValue}>
      <ul className={className}>{children}</ul>
    </AccordionContext.Provider>
  );
}

Accordion.item = AccordionItem;
Accordion.title = AccordionTitle;
Accordion.content = AccordionContent;

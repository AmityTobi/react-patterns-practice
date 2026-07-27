export interface SearchList {
  id: string;
  image: string;
  title: string;
  description: string;
}

export interface AccordionProps {
  children: React.ReactNode;
  className: string;
  id?: string;
}

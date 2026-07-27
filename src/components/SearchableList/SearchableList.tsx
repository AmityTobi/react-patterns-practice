import { ChangeEvent, ReactNode, useRef, useState } from "react";
import { SearchList } from "../../types/patterns";

interface SearchableListProps {
  items: SearchList[];
  children: (item: SearchList) => ReactNode;
  itemKeyFn: (item: SearchList) => string;
}

export default function SearchableList({
  items,
  children,
  itemKeyFn,
}: SearchableListProps) {
  const lastChange = useRef<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const searchResults = items.filter((item) =>
    JSON.stringify(item).toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (lastChange.current) {
      clearTimeout(lastChange.current);
    }

    lastChange.current = setTimeout(() => {
      lastChange.current = null;
      setSearchTerm(event.target.value);
    }, 500);
  }
  return (
    <div className="searchable-list">
      <input type="search" placeholder="Search" onChange={handleChange} />
      <ul>
        {searchResults.map((item) => (
          <li key={itemKeyFn(item)}>{children(item)}</li>
        ))}
      </ul>
    </div>
  );
}

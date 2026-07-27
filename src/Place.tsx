import { SearchList } from "./types/patterns";

interface PlaceProps {
  item: SearchList;
}
export default function Place({ item }: PlaceProps) {
  return (
    <article className="place">
      <img src={item.image} alt={item.title} />
      <div>
        <h2>{item.title}</h2>
        <p>{item.description}</p>
      </div>
    </article>
  );
}

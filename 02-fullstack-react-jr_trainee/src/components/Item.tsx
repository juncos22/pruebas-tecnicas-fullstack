import type { Item } from "../App";

type ItemProps = {
  item: Item;
  onDeleteItem: () => void;
};
export const ItemComponent = ({
  item: { text, timestamp },
  onDeleteItem,
}: ItemProps) => {
  return (
    <li>
      {timestamp.toLocaleString("es-AR")} - {text}
      <button onClick={onDeleteItem}>🚫</button>
    </li>
  );
};

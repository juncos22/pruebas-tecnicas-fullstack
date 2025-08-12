import { useState } from "react";
import type { Item, ItemId } from "../App";

export const useItems = () => {
  const [items, setItems] = useState<Item[]>([]);
  const addItem = (text: string) => {
    const newItem: Item = {
      id: crypto.randomUUID(),
      timestamp: new Date(),
      text,
    };
    setItems((prev) => [...prev, newItem]);
  };
  const removeItem = (id: ItemId) => {
    setItems((prev) => [...prev.filter((t) => t.id !== id)]);
  };

  return { addItem, removeItem, items };
};

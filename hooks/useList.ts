import { useState } from "react";
import { Item } from "@/types/Item";

export function useList() {
  const [items, setItems] = useState<Item[]>([]);

  const addItem = (data: Omit<Item, "dateCreated" | "id">) => {
    const newItem = {
      ...data,
      id: crypto.randomUUID(),
      dateCreated: new Date(),
    } as Item;
    setItems((prev) => [newItem, ...prev]);
  };

  const editItem = (id: string, updates: Partial<Item>) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)));
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const resetList = (newList: Item[] = []) => setItems(newList);

  return { items, addItem, editItem, deleteItem, resetList };
}

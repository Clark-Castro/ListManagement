import { useState, useEffect } from "react";
import { Item } from "@/types/Item";

const STORAGE_KEY = "savvytech-list-items";

export function useList() {
  const initializeItems = (): Item[] => {
    if (typeof window === "undefined") {
      return [];
    }

    try {
      const storedItems = localStorage.getItem(STORAGE_KEY);
      if (storedItems) {
        const items: Item[] = JSON.parse(storedItems);

        return items.map((item) => ({
          ...item,
          dateCreated: new Date(item.dateCreated),
        }));
      }
    } catch (e) {
      console.error("Could not load items from local storage:", e);
      return [];
    }
    return [];
  };

  const [items, setItems] = useState<Item[]>(initializeItems);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch (e) {
        console.error("Could not save items to local storage:", e);
      }
    }
  }, [items]);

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

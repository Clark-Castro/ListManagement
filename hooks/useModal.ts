import { useState } from "react";
import { Item } from "@/types/Item";

type ModalMode = "create" | "edit" | null;

export function useModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<ModalMode>(null);
  const [activeItem, setActiveItem] = useState<Item | null>(null);

  const openCreate = () => {
    setMode("create");
    setActiveItem(null);
    setIsOpen(true);
  };

  const openEdit = (item: Item) => {
    setMode("edit");
    setActiveItem(item);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setMode(null);
    setActiveItem(null);
  };

  return {
    isOpen,
    mode,
    activeItem,
    openCreate,
    openEdit,
    closeModal,
  };
}

import { useState } from "react";

export function useConfirmDelete() {
  const [isPromptOpen, setIsPromptOpen] = useState(false);
  const [itemIdToDelete, setItemIdToDelete] = useState<string | null>(null);

  const openDeletePrompt = (itemId: string) => {
    setItemIdToDelete(itemId);
    setIsPromptOpen(true);
  };

  const closeDeletePrompt = () => {
    setIsPromptOpen(false);
    setItemIdToDelete(null);
  };

  return {
    isPromptOpen,
    itemIdToDelete,
    openDeletePrompt,
    closeDeletePrompt,
  };
}

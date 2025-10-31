"use client";

import List from "@/components/List";
import Modal from "@/components/Modal";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
import { useList } from "@/hooks/useList";
import { useModal } from "@/hooks/useModal";
import { useConfirmDelete } from "@/hooks/useConfirmDelete";
import { useHasMounted } from "@/hooks/useHasMounted";

export default function Home() {
  const hasMounted = useHasMounted();

  const list = useList();
  const modal = useModal();
  const deleteConfirm = useConfirmDelete();

  const modalKey = modal.isOpen ? `${modal.mode}-${modal.activeItem?.id || "new"}` : "closed";

  const handleConfirmedDelete = () => {
    if (deleteConfirm.itemIdToDelete) {
      list.deleteItem(deleteConfirm.itemIdToDelete);
    }
    deleteConfirm.closeDeletePrompt();
  };

  return (
    <div className="w-full flex flex-col items-center gap-10">
      <div className="flex gap-5">
        <button
          onClick={modal.openCreate}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
        >
          + Add Item
        </button>
      </div>

      {!hasMounted ? (
        <p className="text-gray-500 text-center mt-10">Loading items...</p>
      ) : (
        <>
          <List
            items={list.items}
            onEdit={modal.openEdit}
            onDelete={deleteConfirm.openDeletePrompt}
          />

          <Modal key={modalKey} modal={modal} list={list} />

          <DeleteConfirmationModal
            isOpen={deleteConfirm.isPromptOpen}
            onClose={deleteConfirm.closeDeletePrompt}
            onConfirm={handleConfirmedDelete}
          />
        </>
      )}
    </div>
  );
}

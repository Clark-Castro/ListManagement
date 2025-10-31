"use client";

import List from "@/components/List";
import Modal from "@/components/Modal";
import { useList } from "@/hooks/useList";
import { useModal } from "@/hooks/useModal";

export default function Home() {
  const list = useList();
  const modal = useModal();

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

      <List items={list.items} onEdit={modal.openEdit} onDelete={list.deleteItem} />

      <Modal modal={modal} list={list} />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useModal } from "@/hooks/useModal";
import { useList } from "@/hooks/useList";

export default function Modal({
  modal,
  list,
}: {
  modal: ReturnType<typeof useModal>;
  list: ReturnType<typeof useList>;
}) {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");

  useEffect(() => {
    if (modal.mode === "edit" && modal.activeItem) {
      setTitle(modal.activeItem.title);
      setSubtitle(modal.activeItem.subtitle);
    } else {
      setTitle("");
      setSubtitle("");
    }
  }, [modal.isOpen, modal.mode, modal.activeItem]);

  if (!modal.isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modal.mode === "create") {
      list.addItem({ title, subtitle });
    } else if (modal.mode === "edit" && modal.activeItem) {
      list.editItem(modal.activeItem.id, { title, subtitle });
    }
    modal.closeModal();
    // reset local form state
    setTitle("");
    setSubtitle("");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 w-96 shadow-lg flex flex-col gap-5">
        <h2 className="text-xl font-bold">
          {modal.mode === "create" ? "Add New Item" : "Edit Item"}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border rounded-lg px-3 py-2"
            required
          />
          <input
            type="text"
            placeholder="Subtitle"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="border rounded-lg px-3 py-2"
            required
          />
          <div className="flex gap-3 mt-3">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              {modal.mode === "create" ? "Add" : "Save"}
            </button>
            <button
              type="button"
              onClick={() => {
                modal.closeModal();
                setTitle("");
                setSubtitle("");
              }}
              className="flex-1 bg-gray-300 rounded-lg hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

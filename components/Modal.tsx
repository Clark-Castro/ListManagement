"use client";

import { useState } from "react"; 
import { useModal } from "@/hooks/useModal";
import { useList } from "@/hooks/useList";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function Modal({
  modal,
  list,
}: {
  modal: ReturnType<typeof useModal>;
  list: ReturnType<typeof useList>;
}) {
  const initialTitle = modal.mode === "edit" ? modal.activeItem?.title || "" : "";
  const initialSubtitle = modal.mode === "edit" ? modal.activeItem?.subtitle || "" : "";

  const [title, setTitle] = useState(initialTitle);
  const [subtitle, setSubtitle] = useState(initialSubtitle);
  const [titleError, setTitleError] = useState("");
  const [subtitleError, setSubtitleError] = useState("");

  const isFormValid = title.trim() !== "" && subtitle.trim() !== "";

  if (!modal.isOpen) return null;

  const validateForm = () => {
    let valid = true;
    setTitleError("");
    setSubtitleError("");

    if (title.trim() === "") {
      setTitleError("Title is required.");
      valid = false;
    }
    if (subtitle.trim() === "") {
      setSubtitleError("Subtitle is required.");
      valid = false;
    }
    return valid;
  };

  const closeModalAndResetState = () => {
    modal.closeModal();
    setTitleError("");
    setSubtitleError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (modal.mode === "create") {
      list.addItem({ title, subtitle });
    } else if (modal.mode === "edit" && modal.activeItem) {
      list.editItem(modal.activeItem.id, { title, subtitle });
    }
    closeModalAndResetState();
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeModalAndResetState();
        }
      }}
    >
      <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl flex flex-col gap-5 relative">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">
            {modal.mode === "create" ? "Add New Item" : "Edit Item"}
          </h2>
          <button
            onClick={closeModalAndResetState}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close modal"
          >
            <XMarkIcon className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (titleError) validateForm();
              }}
              className={`w-full border ${
                titleError ? "border-red-500" : "border-gray-300"
              } rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all`}
            />
            {titleError && <p className="text-red-500 text-sm mt-1">{titleError}</p>}
          </div>
          <div>
            <input
              type="text"
              placeholder="Subtitle"
              value={subtitle}
              onChange={(e) => {
                setSubtitle(e.target.value);
                if (subtitleError) validateForm();
              }}
              className={`w-full border ${
                subtitleError ? "border-red-500" : "border-gray-300"
              } rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all`}
            />
            {subtitleError && <p className="text-red-500 text-sm mt-1">{subtitleError}</p>}
          </div>
          <div className="flex justify-center mt-3">
            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full text-white py-2 rounded-lg transition-colors ${
                isFormValid ? "bg-blue-600 hover:bg-blue-700" : "bg-blue-300 cursor-not-allowed"
              }`}
            >
              {modal.mode === "create" ? "Add" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

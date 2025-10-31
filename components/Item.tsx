import { Item as ItemType } from "@/types/Item";
import { formatDate } from "@/utils/formatDate"; 

type ItemProps = {
  item: ItemType;
  onEdit: (item: ItemType) => void;
  onDelete: (id: string) => void;
};

export default function Item({ item, onEdit, onDelete }: ItemProps) {
  const formattedDate = formatDate(item.dateCreated);

  return (
    <div className="flex items-center justify-between bg-blue-50 hover:bg-blue-100 transition-all p-5 rounded-3xl w-full">
      <div className="flex flex-col gap-1">
        <p className="font-bold text-2xl">{item.title}</p>
        <p>{item.subtitle}</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <p className="text-sm text-gray-600">{formattedDate}</p>
        <div className="flex gap-3">
          <button
            onClick={() => onEdit(item)}
            className="px-3 py-1 bg-yellow-400 rounded-md hover:bg-yellow-500"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(item.id)}
            className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

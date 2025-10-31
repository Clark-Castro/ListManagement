import { Item as ItemType } from "@/types/Item";
import Item from "./Item";

type ListProps = {
  items: ItemType[];
  onEdit: (item: ItemType) => void;
  onDelete: (id: string) => void;
};

export default function List({ items, onEdit, onDelete }: ListProps) {
  return (
    <div className="flex flex-col gap-5 w-1/2">
      {items.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">No items yet</p>
      ) : (
        items.map((item) => <Item key={item.id} item={item} onEdit={onEdit} onDelete={onDelete} />)
      )}
    </div>
  );
}

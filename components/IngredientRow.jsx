import { Trash2 } from "lucide-react";

export default function IngredientRow({
  ingredient,
  onChange,
  onDelete,
}) {
  return (
    <div className="grid grid-cols-12 gap-3 items-center mb-4">

      <input
        type="text"
        placeholder="Ingredient"
        value={ingredient.name}
        onChange={(e) =>
          onChange({
            ...ingredient,
            name: e.target.value,
          })
        }
        className="col-span-5 border rounded-xl px-4 py-3"
      />

      <input
        type="number"
        placeholder="Qty"
        value={ingredient.quantity}
        onChange={(e) =>
          onChange({
            ...ingredient,
            quantity: e.target.value,
          })
        }
        className="col-span-2 border rounded-xl px-4 py-3"
      />

      <select
        value={ingredient.unit}
        onChange={(e) =>
          onChange({
            ...ingredient,
            unit: e.target.value,
          })
        }
        className="col-span-3 border rounded-xl px-4 py-3"
      >
        <option>g</option>
        <option>kg</option>
        <option>ml</option>
        <option>L</option>
        <option>pcs</option>
        <option>tbsp</option>
        <option>tsp</option>
      </select>

      <button
        onClick={onDelete}
        className="col-span-2 bg-red-500 hover:bg-red-600 text-white rounded-xl py-3 flex justify-center"
      >
        <Trash2 size={18} />
      </button>

    </div>
  );
}
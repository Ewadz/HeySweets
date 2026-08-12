import { Pencil, Trash2 } from "lucide-react";

export default function IngredientCard({
  ingredient,
  onEdit,
  onDelete,
}) {
  return (
    <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-lg transition">

      <div className="flex justify-between items-start">

        <div>

          <h2 className="text-2xl font-bold text-pink-600">
            {ingredient.name}
          </h2>

          <p className="text-gray-500 mt-1">
            {ingredient.measurementType}
          </p>

        </div>

        <div className="flex gap-2">

          <button
            onClick={onEdit}
            className="bg-pink-100 hover:bg-pink-200 p-2 rounded-xl"
          >
            <Pencil size={18} className="text-pink-600" />
          </button>

          <button
            onClick={onDelete}
            className="bg-red-100 hover:bg-red-200 p-2 rounded-xl"
          >
            <Trash2 size={18} className="text-red-600" />
          </button>

        </div>

      </div>

      <div className="mt-6 space-y-3">

        <div className="flex justify-between">
          <span className="text-gray-500">
            Purchase Quantity
          </span>

          <span className="font-semibold">
            {ingredient.purchaseQuantity} {ingredient.purchaseUnit}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">
            Purchase Price
          </span>

          <span className="font-semibold text-pink-600">
            ₱{Number(ingredient.purchasePrice).toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">
            Cost per Base Unit
          </span>

          <span className="font-semibold">
            ₱
            {(
              Number(ingredient.purchasePrice) /
              Number(ingredient.purchaseQuantity)
            ).toFixed(2)}
            /
            {ingredient.purchaseUnit}
          </span>
        </div>

      </div>

    </div>
  );
}
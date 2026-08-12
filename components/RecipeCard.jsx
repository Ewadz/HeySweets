import { Eye, Clock3, Star } from "lucide-react";

export default function RecipeCard({
  recipeName,
  category,
  difficulty,
  yieldPieces,
  cost,
  price,
}) {
  const profit = price - cost;

  return (
    <div className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-pink-100">

      <div className="flex justify-between items-start">

        <div>

          <h2 className="text-2xl font-bold text-pink-600">
            🍪 {recipeName}
          </h2>

          <p className="text-gray-500 mt-1">
            {category}
          </p>

        </div>

        <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm font-medium">
          {difficulty}
        </span>

      </div>

      <div className="flex items-center gap-2 mt-5 text-gray-500">

        <Clock3 size={18} />

        <span>{yieldPieces} pcs</span>

      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">

        <div>

          <p className="text-gray-400 text-sm">
            Cost
          </p>

          <h3 className="text-lg font-bold">
            ₱{cost}
          </h3>

        </div>

        <div>

          <p className="text-gray-400 text-sm">
            Price
          </p>

          <h3 className="text-lg font-bold text-pink-600">
            ₱{price}
          </h3>

        </div>

        <div>

          <p className="text-gray-400 text-sm">
            Profit
          </p>

          <h3 className="text-lg font-bold text-green-600">
            ₱{profit}
          </h3>

        </div>

      </div>

      <button
  onClick={() =>
    navigate(`/recipes/${recipe.id}`, {
      state: { recipe },
    })
  }
  className="flex-1 border border-pink-200 text-pink-600 hover:bg-pink-50 py-3 rounded-xl flex items-center justify-center gap-2 font-medium"
>
  <Eye size={17} />
  View
</button>

    </div>
  );
}
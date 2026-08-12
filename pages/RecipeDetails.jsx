import { useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { ArrowLeft, Pencil } from "lucide-react";

export default function RecipeDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const recipe = location.state?.recipe;

  if (!recipe) {
    return (
      <Layout>
        <div className="bg-white rounded-3xl shadow-md p-12 text-center">
          <h2 className="text-2xl font-semibold text-gray-700">
            Recipe not found
          </h2>

          <button
            onClick={() => navigate("/recipes")}
            className="mt-6 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl"
          >
            Back to Recipes
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>

      {/* HEADER */}

      <div className="flex justify-between items-center">

        <div>

          <button
            onClick={() => navigate("/recipes")}
            className="flex items-center gap-2 text-gray-500 hover:text-pink-600 mb-4"
          >
            <ArrowLeft size={18} />
            Back to Recipes
          </button>

          <h1 className="text-4xl font-bold text-pink-600">
            {recipe.name}
          </h1>

          <p className="text-gray-500 mt-2">
            {recipe.category || "Uncategorized"}
          </p>

        </div>

        <button
          onClick={() =>
            navigate("/recipes/new", {
              state: {
                recipe,
                editMode: true,
              },
            })
          }
          className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl flex items-center gap-2"
        >
          <Pencil size={18} />
          Edit Recipe
        </button>

      </div>

      {/* RECIPE INFORMATION */}

      <div className="bg-white rounded-3xl shadow-md p-8 mt-8">

        <h2 className="text-2xl font-bold text-pink-600 mb-6">
          Recipe Information
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div>
            <p className="text-gray-500 text-sm">
              Difficulty
            </p>

            <p className="text-yellow-400 text-xl mt-1">
              {"★".repeat(Number(recipe.difficulty) || 0)}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">
              Preparation Time
            </p>

            <p className="font-semibold mt-1">
              {recipe.prepTime || 0}{" "}
              {recipe.prepUnit || "Hours"}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">
              Yield
            </p>

            <p className="font-semibold mt-1">
              {recipe.yield || 0}{" "}
              {recipe.yieldUnit || "pcs"}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">
              Selling Price / Piece
            </p>

            <p className="font-semibold text-pink-600 mt-1">
              ₱{Number(recipe.sellingPrice || 0).toFixed(2)}
            </p>
          </div>

        </div>

      </div>

      {/* INGREDIENTS */}

      <div className="bg-white rounded-3xl shadow-md p-8 mt-8">

        <h2 className="text-2xl font-bold text-pink-600 mb-6">
          Ingredients
        </h2>

        {recipe.ingredients?.length > 0 ? (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b text-left">

                  <th className="py-3">
                    Ingredient
                  </th>

                  <th>
                    Quantity
                  </th>

                  <th>
                    Unit
                  </th>

                  <th>
                    Cost
                  </th>

                </tr>

              </thead>

              <tbody>

                {recipe.ingredients.map((item, index) => (

                  <tr
                    key={index}
                    className="border-b"
                  >

                    <td className="py-4 font-medium">
                      {item.name}
                    </td>

                    <td>
                      {item.quantity}
                    </td>

                    <td>
                      {item.unit}
                    </td>

                    <td className="font-semibold">
                      ₱{Number(item.cost || 0).toFixed(2)}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        ) : (

          <p className="text-gray-400">
            No ingredients recorded.
          </p>

        )}

        <div className="flex justify-end mt-6">

          <div className="bg-pink-50 border border-pink-200 rounded-xl px-6 py-4">

            <p className="text-gray-500 text-sm">
              Ingredient Cost
            </p>

            <p className="text-2xl font-bold text-pink-600">
              ₱{Number(recipe.ingredientCost || 0).toFixed(2)}
            </p>

          </div>

        </div>

      </div>

      {/* PACKAGING */}

      <div className="bg-white rounded-3xl shadow-md p-8 mt-8">

        <h2 className="text-2xl font-bold text-pink-600 mb-6">
          Packaging
        </h2>

        {recipe.packaging?.length > 0 ? (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b text-left">

                  <th className="py-3">
                    Packaging
                  </th>

                  <th>
                    Quantity
                  </th>

                  <th>
                    Unit
                  </th>

                  <th>
                    Cost
                  </th>

                </tr>

              </thead>

              <tbody>

                {recipe.packaging.map((item, index) => (

                  <tr
                    key={index}
                    className="border-b"
                  >

                    <td className="py-4 font-medium">
                      {item.name}
                    </td>

                    <td>
                      {item.quantity}
                    </td>

                    <td>
                      {item.unit}
                    </td>

                    <td className="font-semibold">
                      ₱{Number(item.cost || 0).toFixed(2)}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        ) : (

          <p className="text-gray-400">
            No packaging recorded.
          </p>

        )}

        <div className="flex justify-end mt-6">

          <div className="bg-pink-50 border border-pink-200 rounded-xl px-6 py-4">

            <p className="text-gray-500 text-sm">
              Packaging Cost
            </p>

            <p className="text-2xl font-bold text-pink-600">
              ₱{Number(recipe.packagingCost || 0).toFixed(2)}
            </p>

          </div>

        </div>

      </div>

      {/* COST SUMMARY */}

      <div className="bg-white rounded-3xl shadow-md p-8 mt-8 mb-10">

        <h2 className="text-2xl font-bold text-pink-600 mb-6">
          Cost Summary
        </h2>

        <div className="space-y-4">

          <div className="flex justify-between">
            <span>Ingredient Cost</span>
            <span className="font-semibold">
              ₱{Number(recipe.ingredientCost || 0).toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>+50% Miscellaneous</span>
            <span className="font-semibold">
              ₱{Number(recipe.miscCost || 0).toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>+50% Labor</span>
            <span className="font-semibold">
              ₱{Number(recipe.laborCost || 0).toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Packaging Cost</span>
            <span className="font-semibold">
              ₱{Number(recipe.packagingCost || 0).toFixed(2)}
            </span>
          </div>

          <hr />

          <div className="flex justify-between text-lg font-bold">
            <span>Grand Total</span>

            <span className="text-pink-600">
              ₱{Number(recipe.productionCost || 0).toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Yield</span>

            <span className="font-semibold">
              {recipe.yield || 0} {recipe.yieldUnit || "pcs"}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Cost per Piece</span>

            <span className="font-semibold">
              ₱{Number(recipe.costPerPiece || 0).toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Selling Price / Piece</span>

            <span className="font-semibold">
              ₱{Number(recipe.sellingPrice || 0).toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Total Selling Price</span>

            <span className="font-semibold">
              ₱{Number(recipe.totalSellingPrice || 0).toFixed(2)}
            </span>
          </div>

          <hr />

          <div className="flex justify-between text-xl font-bold">

            <span>
              Expected Profit
            </span>

            <span
              className={
                Number(recipe.profit || 0) >= 0
                  ? "text-green-600"
                  : "text-red-600"
              }
            >
              ₱{Number(recipe.profit || 0).toFixed(2)}
            </span>

          </div>

          <div className="flex justify-between">

            <span>
              Profit Margin
            </span>

            <span
              className={
                Number(recipe.profitMargin || 0) >= 0
                  ? "text-green-600 font-bold"
                  : "text-red-600 font-bold"
              }
            >
              {Number(recipe.profitMargin || 0).toFixed(2)}%
            </span>

          </div>

        </div>

      </div>

    </Layout>
  );
}
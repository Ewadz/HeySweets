import Layout from "../components/Layout";
import { useRecipes } from "../context/RecipeContext";

export default function Reports() {
  const { recipes } = useRecipes();

  const totalIngredientCost = recipes.reduce(
    (sum, recipe) => sum + Number(recipe.ingredientCost || 0),
    0
  );

  const totalPackagingCost = recipes.reduce(
    (sum, recipe) => sum + Number(recipe.packagingCost || 0),
    0
  );

  const totalProductionCost = recipes.reduce(
    (sum, recipe) => sum + Number(recipe.productionCost || 0),
    0
  );

  const totalSales = recipes.reduce(
    (sum, recipe) => sum + Number(recipe.sellingPrice || 0),
    0
  );

  const totalProfit = recipes.reduce(
    (sum, recipe) => sum + Number(recipe.profit || 0),
    0
  );

  return (
    <Layout>

      {/* Header */}

      <div>
        <h1 className="text-4xl font-bold text-pink-600">
          Reports
        </h1>

        <p className="text-gray-500 mt-2">
          View your recipe costs, sales, and estimated profit.
        </p>
      </div>

      {/* Summary Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500">
            Total Recipes
          </p>

          <p className="text-3xl font-bold text-pink-600 mt-2">
            {recipes.length}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500">
            Production Cost
          </p>

          <p className="text-3xl font-bold text-pink-600 mt-2">
            ₱{totalProductionCost.toFixed(2)}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500">
            Total Sales
          </p>

          <p className="text-3xl font-bold text-pink-600 mt-2">
            ₱{totalSales.toFixed(2)}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500">
            Estimated Profit
          </p>

          <p
            className={`text-3xl font-bold mt-2 ${
              totalProfit >= 0
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            ₱{totalProfit.toFixed(2)}
          </p>
        </div>

      </div>

      {/* Cost Breakdown */}

      <div className="bg-white rounded-2xl shadow p-6 mt-8">

        <h2 className="text-xl font-semibold mb-6">
          Cost Breakdown
        </h2>

        <div className="space-y-4">

          <div className="flex justify-between">
            <span className="text-gray-500">
              Ingredient Cost
            </span>

            <span className="font-semibold">
              ₱{totalIngredientCost.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">
              Packaging Cost
            </span>

            <span className="font-semibold">
              ₱{totalPackagingCost.toFixed(2)}
            </span>
          </div>

          <div className="border-t pt-4 flex justify-between font-bold">
            <span>
              Total Production Cost
            </span>

            <span className="text-pink-600">
              ₱{totalProductionCost.toFixed(2)}
            </span>
          </div>

        </div>

      </div>

      {/* Recipe Report */}

      <div className="bg-white rounded-2xl shadow p-6 mt-8 mb-10">

        <h2 className="text-xl font-semibold mb-6">
          Recipe Report
        </h2>

        {recipes.length === 0 ? (

          <div className="text-center py-10 text-gray-400">
            No recipes available for reporting yet.
          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="border-b text-left">

                  <th className="py-4">
                    Recipe
                  </th>

                  <th>
                    Production Cost
                  </th>

                  <th>
                    Selling Price
                  </th>

                  <th>
                    Profit
                  </th>

                  <th>
                    Margin
                  </th>

                </tr>
              </thead>

              <tbody>

                {recipes.map((recipe) => (

                  <tr
                    key={recipe.id}
                    className="border-b"
                  >

                    <td className="py-4 font-medium">
                      {recipe.name}
                    </td>

                    <td>
                      ₱
                      {Number(
                        recipe.productionCost || 0
                      ).toFixed(2)}
                    </td>

                    <td>
                      ₱
                      {Number(
                        recipe.sellingPrice || 0
                      ).toFixed(2)}
                    </td>

                    <td
                      className={
                        Number(recipe.profit || 0) >= 0
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      ₱
                      {Number(
                        recipe.profit || 0
                      ).toFixed(2)}
                    </td>

                    <td>
                      {Number(
                        recipe.profitMargin || 0
                      ).toFixed(2)}
                      %
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </Layout>
  );
}
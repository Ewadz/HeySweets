import Layout from "../components/Layout";
import StatsCard from "../components/StatsCard";

import { useIngredients } from "../context/IngredientContext";
import { usePackaging } from "../context/PackagingContext";
import { useRecipes } from "../context/RecipeContext";

export default function Dashboard() {
  const { ingredients } = useIngredients();
  const { packaging } = usePackaging();
  const { recipes } = useRecipes();

  // Total estimated profit from all saved recipes
  const estimatedProfit = recipes.reduce(
    (sum, recipe) => sum + Number(recipe.profit || 0),
    0
  );

  // Show the latest 5 recipes
  const recentRecipes = [...recipes]
    .reverse()
    .slice(0, 5);

  return (
    <Layout>

      <h1 className="text-4xl font-bold text-pink-600">
        Dashboard
      </h1>

      <p className="text-gray-500 mt-2">
        Overview of your bakery inventory and recipes.
      </p>

      {/* Statistics */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

        <StatsCard
          title="Recipes"
          value={recipes.length}
        />

        <StatsCard
          title="Ingredients"
          value={ingredients.length}
        />

        <StatsCard
          title="Packaging"
          value={packaging.length}
        />

        <StatsCard
          title="Estimated Profit"
          value={`₱${estimatedProfit.toFixed(2)}`}
        />

      </div>

      {/* Recent Recipes */}

      <div className="bg-white rounded-2xl shadow p-6 mt-8">

        <h2 className="text-xl font-semibold mb-4">
          Recent Recipes
        </h2>

        {recentRecipes.length === 0 ? (

          <p className="text-gray-500">
            No recipes yet. Click{" "}
            <strong>+ New Recipe</strong>{" "}
            to create your first recipe.
          </p>

        ) : (

          <div className="space-y-3">

            {recentRecipes.map((recipe) => (

              <div
                key={recipe.id}
                className="flex justify-between items-center border-b last:border-b-0 py-4"
              >

                <div>

                  <p className="font-semibold">
                    {recipe.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    {recipe.category}
                  </p>

                </div>

                <div className="text-right">

                  <p className="font-semibold text-pink-600">
                    ₱{Number(recipe.sellingPrice || 0).toFixed(2)}
                  </p>

                  <p
                    className={
                      Number(recipe.profit || 0) >= 0
                        ? "text-sm text-green-600"
                        : "text-sm text-red-600"
                    }
                  >
                    Profit: ₱
                    {Number(recipe.profit || 0).toFixed(2)}
                  </p>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </Layout>
  );
}
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import Layout from "../components/Layout";
import { useRecipes } from "../context/RecipeContext";

export default function Recipes() {
  const { recipes, deleteRecipe } = useRecipes();

  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  /* =========================
     FILTER + SORT RECIPES
  ========================= */

  const filteredRecipes = useMemo(() => {
    const filtered = recipes.filter((recipe) => {
      const matchesSearch =
        recipe.name
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        recipe.category === category;

      return matchesSearch && matchesCategory;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return Number(a.id) - Number(b.id);

        case "profit-high":
          return (
            Number(b.profit || 0) -
            Number(a.profit || 0)
          );

        case "profit-low":
          return (
            Number(a.profit || 0) -
            Number(b.profit || 0)
          );

        case "price-high":
          return (
            Number(b.sellingPrice || 0) -
            Number(a.sellingPrice || 0)
          );

        case "price-low":
          return (
            Number(a.sellingPrice || 0) -
            Number(b.sellingPrice || 0)
          );

        case "newest":
        default:
          return (
            Number(b.id) -
            Number(a.id)
          );
      }
    });
  }, [
    recipes,
    search,
    category,
    sortBy,
  ]);

  /* =========================
     DELETE RECIPE
  ========================= */

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    if (confirmed) {
      deleteRecipe(id);
    }
  };

  /* =========================
     EDIT RECIPE
  ========================= */

  const handleEdit = (recipe) => {
    navigate("/recipes/new", {
      state: {
        recipe,
        editMode: true,
      },
    });
  };

  /* =========================
     VIEW RECIPE
  ========================= */

  const handleView = (recipe) => {
    navigate(`/recipes/${recipe.id}`, {
      state: {
        recipe,
      },
    });
  };

  /* =========================
     NEW RECIPE
  ========================= */

  const handleNewRecipe = () => {
    navigate("/recipes/new");
  };

  return (
    <Layout>

      {/* =========================
          HEADER
      ========================= */}

      <div className="flex justify-between items-start gap-3">

        <div>

          <h1 className="text-4xl font-bold text-pink-600">
            Recipes
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your recipes and view their costing.
          </p>

        </div>

        <button
  onClick={handleNewRecipe}
  className="bg-pink-500 hover:bg-pink-600 text-white 
             px-3 sm:px-6 
             py-2 sm:py-3 
             rounded-xl 
             flex items-center justify-center gap-2 
             font-semibold 
             text-sm sm:text-base 
             whitespace-nowrap"
>
  <Plus size={17} />
  <span>New Recipe</span>
</button>

      </div>

      {/* =========================
          SEARCH + FILTER + SORT
      ========================= */}

      <div className="flex flex-col md:flex-row gap-4 mt-8">

        {/* Search */}

        <div className="relative flex-1">

          <Search
            className="absolute left-4 top-3 text-gray-400"
            size={20}
          />

          <input
            type="text"
            placeholder="Search recipe..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full pl-12 py-3 rounded-xl border border-pink-200 bg-white focus:outline-none focus:ring-2 focus:ring-pink-300"
          />

        </div>

        {/* Category */}

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="md:w-52 py-3 px-4 rounded-xl border border-pink-200 bg-white focus:outline-none focus:ring-2 focus:ring-pink-300"
        >

          <option value="All">
            All Categories
          </option>

          <option value="Cookies">
            Cookies
          </option>

          <option value="Cakes">
            Cakes
          </option>

          <option value="Brownies">
            Brownies
          </option>

          <option value="Cupcakes">
            Cupcakes
          </option>

          <option value="Bars">
            Bars
          </option>

          <option value="Others">
            Others
          </option>

        </select>

        {/* Sort */}

        <select
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value)
          }
          className="md:w-56 py-3 px-4 rounded-xl border border-pink-200 bg-white focus:outline-none focus:ring-2 focus:ring-pink-300"
        >

          <option value="newest">
            Newest
          </option>

          <option value="oldest">
            Oldest
          </option>

          <option value="profit-high">
            Highest Profit
          </option>

          <option value="profit-low">
            Lowest Profit
          </option>

          <option value="price-high">
            Highest Selling Price
          </option>

          <option value="price-low">
            Lowest Selling Price
          </option>

        </select>

      </div>

      {/* =========================
          RECIPE COUNT
      ========================= */}

      {recipes.length > 0 && (

        <div className="mt-6 text-sm text-gray-500">
          Showing{" "}
          <span className="font-semibold text-gray-700">
            {filteredRecipes.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-700">
            {recipes.length}
          </span>{" "}
          recipes
        </div>

      )}

      {/* =========================
          EMPTY STATE
      ========================= */}

      {filteredRecipes.length === 0 ? (

        <div className="bg-white rounded-3xl shadow-md mt-6 p-12 text-center">

          <div className="text-5xl mb-4">
            🍪
          </div>

          <h2 className="text-2xl font-semibold text-gray-700">
            {recipes.length === 0
              ? "No Recipes Yet"
              : "No Recipes Found"}
          </h2>

          <p className="text-gray-500 mt-2">

            {recipes.length === 0
              ? 'Click "New Recipe" to create your first recipe.'
              : "Try changing your search or category filter."}

          </p>

          {recipes.length === 0 && (

            <button
              onClick={handleNewRecipe}
              className="mt-6 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Create Recipe
            </button>

          )}

        </div>

      ) : (

        /* =========================
           RECIPE CARDS
        ========================= */

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">

          {filteredRecipes.map((recipe) => (

            <div
              key={recipe.id}
              className="bg-white rounded-3xl shadow-md p-6 hover:shadow-lg transition"
            >

              {/* =========================
                  RECIPE HEADER
              ========================= */}

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-xl font-bold text-gray-800">
                    {recipe.name}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {recipe.category || "Uncategorized"}
                  </p>

                </div>

                <div className="text-yellow-400 text-lg">
                  {"★".repeat(
                    Number(recipe.difficulty) || 0
                  )}
                </div>

              </div>

              {/* =========================
                  YIELD
              ========================= */}

              <div className="bg-pink-50 rounded-xl p-4 mt-5">

                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Yield
                  </span>

                  <span className="font-semibold">
                    {recipe.yield || 0}{" "}
                    {recipe.yieldUnit || "pcs"}
                  </span>

                </div>

              </div>

              {/* =========================
                  COST INFORMATION
              ========================= */}

              <div className="mt-5 space-y-3">

                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Grand Total
                  </span>

                  <span className="font-semibold">
                    ₱
                    {Number(
                      recipe.productionCost || 0
                    ).toFixed(2)}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Cost / Piece
                  </span>

                  <span className="font-semibold">
                    ₱
                    {Number(
                      recipe.costPerPiece || 0
                    ).toFixed(2)}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Selling / Piece
                  </span>

                  <span className="font-semibold text-pink-600">
                    ₱
                    {Number(
                      recipe.sellingPrice || 0
                    ).toFixed(2)}
                  </span>

                </div>

                <div className="flex justify-between border-t pt-3">

                  <span className="font-medium">
                    Expected Profit
                  </span>

                  <span
                    className={
                      Number(recipe.profit || 0) >= 0
                        ? "text-green-600 font-bold"
                        : "text-red-600 font-bold"
                    }
                  >
                    ₱
                    {Number(
                      recipe.profit || 0
                    ).toFixed(2)}
                  </span>

                </div>

              </div>

              {/* =========================
                  BUTTONS
              ========================= */}

              <div className="flex gap-3 mt-6">

                {/* VIEW */}

                <button
                  onClick={() =>
                    handleView(recipe)
                  }
                  className="flex-1 border border-pink-200 text-pink-600 hover:bg-pink-50 py-3 rounded-xl flex items-center justify-center gap-2 font-medium"
                >
                  <Eye size={17} />
                  View
                </button>

                {/* EDIT */}

                <button
                  onClick={() =>
                    handleEdit(recipe)
                  }
                  className="flex-1 border border-pink-200 text-pink-600 hover:bg-pink-50 py-3 rounded-xl flex items-center justify-center gap-2 font-medium"
                >
                  <Pencil size={17} />
                  Edit
                </button>

                {/* DELETE */}

                <button
                  onClick={() =>
                    handleDelete(recipe.id)
                  }
                  className="px-4 border border-red-200 text-red-500 hover:bg-red-50 py-3 rounded-xl"
                >
                  <Trash2 size={17} />
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </Layout>
  );
}
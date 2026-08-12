import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { Plus, Trash2 } from "lucide-react";

import SelectIngredientModal from "../components/SelectIngredientModal";
import SelectPackagingModal from "../components/SelectPackagingModal";

import { useIngredients } from "../context/IngredientContext";
import { usePackaging } from "../context/PackagingContext";
import { useRecipes } from "../context/RecipeContext";

export default function NewRecipe() {
  const { ingredients } = useIngredients();
  const { packaging } = usePackaging();
  const { addRecipe, updateRecipe } = useRecipes();

  const location = useLocation();
  const navigate = useNavigate();

  const editingRecipe = location.state?.recipe || null;
  const editMode = location.state?.editMode || false;

  const [ingredientModal, setIngredientModal] = useState(false);
  const [packagingModal, setPackagingModal] = useState(false);

  const [recipeIngredients, setRecipeIngredients] = useState([]);
  const [recipePackaging, setRecipePackaging] = useState([]);

  const [recipe, setRecipe] = useState({
    name: "",
    category: "",
    difficulty: 3,
    prepTime: "",
    prepUnit: "Hours",
    yield: "",
    yieldUnit: "pcs",
    sellingPrice: "",
  });

  /* =========================
     LOAD RECIPE FOR EDITING
  ========================= */

  useEffect(() => {
    if (editingRecipe) {
      setRecipe({
        name: editingRecipe.name || "",
        category: editingRecipe.category || "",
        difficulty: Number(editingRecipe.difficulty) || 3,
        prepTime: editingRecipe.prepTime || "",
        prepUnit: editingRecipe.prepUnit || "Hours",
        yield: editingRecipe.yield || "",
        yieldUnit: editingRecipe.yieldUnit || "pcs",
        sellingPrice: editingRecipe.sellingPrice || "",
      });

      setRecipeIngredients(editingRecipe.ingredients || []);
      setRecipePackaging(editingRecipe.packaging || []);
    }
  }, [editingRecipe]);

  /* =========================
     GENERAL INPUT
  ========================= */

  const handleChange = (e) => {
    setRecipe({
      ...recipe,
      [e.target.name]: e.target.value,
    });
  };

  /* =========================
     INGREDIENTS
  ========================= */

  const handleAddIngredient = (ingredient) => {
    setRecipeIngredients((prev) => [
      ...prev,
      ingredient,
    ]);
  };

  const removeIngredient = (index) => {
    setRecipeIngredients((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const ingredientTotal = recipeIngredients.reduce(
    (sum, item) => sum + Number(item.cost || 0),
    0
  );

  /* =========================
     PACKAGING
  ========================= */

  const handleAddPackaging = (item) => {
    setRecipePackaging((prev) => [
      ...prev,
      item,
    ]);
  };

  const removePackaging = (index) => {
    setRecipePackaging((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const packagingTotal = recipePackaging.reduce(
    (sum, item) => sum + Number(item.cost || 0),
    0
  );

  /* =========================
     COST COMPUTATION
  ========================= */

  // Miscellaneous = 50% of ingredient cost
  const miscCost = ingredientTotal * 0.50;

  // Labor = 50% of ingredient + misc subtotal
  const laborCost =
    (ingredientTotal + miscCost) * 0.50;

  // Grand total / total production cost
  const productionCost =
    ingredientTotal +
    miscCost +
    laborCost +
    packagingTotal;

  // Selling price per piece
  const sellingPricePerPiece =
    Number(recipe.sellingPrice) || 0;

  // Number of pieces produced
  const yieldQuantity =
    Number(recipe.yield) || 0;

  // Total selling price for the entire batch
  const totalSellingPrice =
    yieldQuantity * sellingPricePerPiece;

  // Profit
  const profit =
    totalSellingPrice - productionCost;

  // Profit margin
  const profitMargin =
    totalSellingPrice > 0
      ? (profit / totalSellingPrice) * 100
      : 0;

  // Cost per piece
  const costPerPiece =
    yieldQuantity > 0
      ? productionCost / yieldQuantity
      : 0;

  /* =========================
     SAVE / UPDATE RECIPE
  ========================= */

  const handleSaveRecipe = () => {
    if (!recipe.name.trim()) {
      alert("Please enter a recipe name.");
      return;
    }

    if (!recipe.category) {
      alert("Please select a category.");
      return;
    }

    if (recipeIngredients.length === 0) {
      alert("Please add at least one ingredient.");
      return;
    }

    if (!recipe.yield || Number(recipe.yield) <= 0) {
      alert("Please enter the recipe yield.");
      return;
    }

    if (
      !recipe.sellingPrice ||
      Number(recipe.sellingPrice) <= 0
    ) {
      alert("Please enter the selling price per piece.");
      return;
    }

    const recipeData = {
      ...(editingRecipe || {}),
      ...recipe,

      difficulty: Number(recipe.difficulty),
      prepTime: Number(recipe.prepTime) || 0,
      yield: Number(recipe.yield),

      // Selling price per piece
      sellingPrice: sellingPricePerPiece,

      // Total selling price for the batch
      totalSellingPrice: totalSellingPrice,

      // Ingredients and packaging
      ingredients: recipeIngredients,
      packaging: recipePackaging,

      // Cost breakdown
      ingredientCost: ingredientTotal,
      miscCost: miscCost,
      laborCost: laborCost,
      packagingCost: packagingTotal,

      // Final production cost
      productionCost: productionCost,

      // Profit information
      profit: profit,
      profitMargin: profitMargin,
      costPerPiece: costPerPiece,
    };

    if (editMode && editingRecipe) {
      updateRecipe(recipeData);

      alert("Recipe updated successfully!");
    } else {
      addRecipe(recipeData);

      alert("Recipe saved successfully!");
    }

    navigate("/recipes");
  };

  return (
    <Layout>

      {/* =========================
          HEADER
      ========================= */}

      <div className="flex justify-between items-start">

        <div>

          <h1 className="text-4xl font-bold text-pink-600">
            {editMode
              ? "Edit Recipe"
              : "Create New Recipe"}
          </h1>

          <p className="text-gray-500 mt-2">
            {editMode
              ? "Update your recipe information and costs."
              : "Add your recipe information before selecting ingredients."}
          </p>

        </div>

      </div>

      {/* =========================
          RECIPE INFORMATION
      ========================= */}

      <div className="bg-white rounded-3xl shadow-md p-8 mt-8">

        <h2 className="text-2xl font-semibold mb-6 text-pink-600">
          Recipe Information
        </h2>

        {/* Recipe Name */}

        <div className="mb-6">

          <label className="font-medium">
            Recipe Name
          </label>

          <input
            type="text"
            name="name"
            value={recipe.name}
            onChange={handleChange}
            placeholder="Chocolate Chip Cookies"
            className="w-full mt-2 border border-pink-200 rounded-xl p-3"
          />

        </div>

        {/* Category */}

        <div className="mb-6">

          <label className="font-medium">
            Category
          </label>

          <select
            name="category"
            value={recipe.category}
            onChange={handleChange}
            className="w-full mt-2 border border-pink-200 rounded-xl p-3"
          >

            <option value="">
              Select Category
            </option>

            <option>Cookies</option>
            <option>Cakes</option>
            <option>Brownies</option>
            <option>Cupcakes</option>
            <option>Bars</option>
            <option>Others</option>

          </select>

        </div>

        {/* Difficulty */}

        <div className="mb-6">

          <label className="font-medium">
            Difficulty
          </label>

          <div className="flex gap-2 mt-3">

            {[1, 2, 3, 4, 5].map((star) => (

              <button
                key={star}
                type="button"
                onClick={() =>
                  setRecipe({
                    ...recipe,
                    difficulty: star,
                  })
                }
                className={`text-3xl ${
                  star <= recipe.difficulty
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
              >
                ★
              </button>

            ))}

          </div>

        </div>

        {/* Preparation Time */}

        <div className="mb-6">

          <label className="font-medium">
            Preparation Time
          </label>

          <div className="grid grid-cols-2 gap-4 mt-2">

            <input
              type="number"
              name="prepTime"
              value={recipe.prepTime}
              onChange={handleChange}
              placeholder="2"
              className="border border-pink-200 rounded-xl p-3"
            />

            <select
              name="prepUnit"
              value={recipe.prepUnit}
              onChange={handleChange}
              className="border border-pink-200 rounded-xl p-3"
            >

              <option>Minutes</option>
              <option>Hours</option>

            </select>

          </div>

        </div>

        {/* Yield */}

        <div className="mb-6">

          <label className="font-medium">
            Yield
          </label>

          <div className="grid grid-cols-2 gap-4 mt-2">

            <input
              type="number"
              name="yield"
              value={recipe.yield}
              onChange={handleChange}
              placeholder="13"
              className="border border-pink-200 rounded-xl p-3"
            />

            <select
              name="yieldUnit"
              value={recipe.yieldUnit}
              onChange={handleChange}
              className="border border-pink-200 rounded-xl p-3"
            >

              <option>pcs</option>
              <option>boxes</option>
              <option>trays</option>
              <option>loaves</option>

            </select>

          </div>

        </div>

        {/* Selling Price */}

        <div>

          <label className="font-medium">
            Selling Price per Piece (₱)
          </label>

          <input
            type="number"
            name="sellingPrice"
            value={recipe.sellingPrice}
            onChange={handleChange}
            placeholder="35"
            className="w-full mt-2 border border-pink-200 rounded-xl p-3"
          />

        </div>

      </div>

      {/* =========================
          INGREDIENTS
      ========================= */}

      <div className="bg-white rounded-3xl shadow-md p-8 mt-8">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-semibold text-pink-600">
            Ingredients
          </h2>

          <button
            type="button"
            onClick={() => setIngredientModal(true)}
            className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-3 rounded-xl flex items-center gap-2"
          >
            <Plus size={18} />
            Add Ingredient
          </button>

        </div>

        {recipeIngredients.length === 0 ? (

          <div className="text-center py-10 text-gray-400">
            No ingredients added yet.
          </div>

        ) : (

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

                  <th></th>

                </tr>

              </thead>

              <tbody>

                {recipeIngredients.map((item, index) => (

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

                    <td className="font-semibold text-pink-600">
                      ₱{Number(item.cost || 0).toFixed(2)}
                    </td>

                    <td>

                      <button
                        type="button"
                        onClick={() =>
                          removeIngredient(index)
                        }
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

        <div className="flex justify-end mt-6">

          <div className="bg-pink-50 border border-pink-200 rounded-xl px-6 py-4">

            <p className="text-gray-500 text-sm">
              Ingredient Total
            </p>

            <p className="text-2xl font-bold text-pink-600">
              ₱{ingredientTotal.toFixed(2)}
            </p>

          </div>

        </div>

      </div>

      {/* =========================
          PACKAGING
      ========================= */}

      <div className="bg-white rounded-3xl shadow-md p-8 mt-8">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-semibold text-pink-600">
            Packaging
          </h2>

          <button
            type="button"
            onClick={() => setPackagingModal(true)}
            className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-3 rounded-xl flex items-center gap-2"
          >
            <Plus size={18} />
            Add Packaging
          </button>

        </div>

        {recipePackaging.length === 0 ? (

          <div className="text-center py-10 text-gray-400">
            No packaging added yet.
          </div>

        ) : (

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

                  <th></th>

                </tr>

              </thead>

              <tbody>

                {recipePackaging.map((item, index) => (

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

                    <td className="font-semibold text-pink-600">
                      ₱{Number(item.cost || 0).toFixed(2)}
                    </td>

                    <td>

                      <button
                        type="button"
                        onClick={() =>
                          removePackaging(index)
                        }
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

        <div className="flex justify-end mt-6">

          <div className="bg-pink-50 border border-pink-200 rounded-xl px-6 py-4">

            <p className="text-gray-500 text-sm">
              Packaging Total
            </p>

            <p className="text-2xl font-bold text-pink-600">
              ₱{packagingTotal.toFixed(2)}
            </p>

          </div>

        </div>

      </div>

      {/* =========================
          COST SUMMARY
      ========================= */}

      <div className="bg-white rounded-3xl shadow-md p-8 mt-8 mb-10">

        <h2 className="text-2xl font-bold text-pink-600 mb-6">
          Recipe Cost Summary
        </h2>

        <div className="space-y-4">

          {/* Ingredient */}

          <div className="flex justify-between">

            <span>
              Ingredient Cost
            </span>

            <span className="font-semibold">
              ₱{ingredientTotal.toFixed(2)}
            </span>

          </div>

          {/* Misc */}

          <div className="flex justify-between">

            <span>
              +50% Miscellaneous
            </span>

            <span className="font-semibold">
              ₱{miscCost.toFixed(2)}
            </span>

          </div>

          {/* Labor */}

          <div className="flex justify-between">

            <span>
              +50% Labor
            </span>

            <span className="font-semibold">
              ₱{laborCost.toFixed(2)}
            </span>

          </div>

          {/* Packaging */}

          <div className="flex justify-between">

            <span>
              Packaging Cost
            </span>

            <span className="font-semibold">
              ₱{packagingTotal.toFixed(2)}
            </span>

          </div>

          <hr />

          {/* Grand Total */}

          <div className="flex justify-between text-lg font-bold">

            <span>
              Grand Total
            </span>

            <span className="text-pink-600">
              ₱{productionCost.toFixed(2)}
            </span>

          </div>

          {/* Yield */}

          <div className="flex justify-between">

            <span>
              Yield
            </span>

            <span className="font-semibold">
              {yieldQuantity} {recipe.yieldUnit}
            </span>

          </div>

          {/* Cost Per Piece */}

          <div className="flex justify-between">

            <span>
              Cost per Piece
            </span>

            <span className="font-semibold">
              ₱{costPerPiece.toFixed(2)}
            </span>

          </div>

          {/* Selling Price Per Piece */}

          <div className="flex justify-between">

            <span>
              Selling Price / Piece
            </span>

            <span className="font-semibold">
              ₱{sellingPricePerPiece.toFixed(2)}
            </span>

          </div>

          {/* Total Selling Price */}

          <div className="flex justify-between">

            <span>
              Total Selling Price
            </span>

            <span className="font-semibold">
              ₱{totalSellingPrice.toFixed(2)}
            </span>

          </div>

          <hr />

          {/* Profit */}

          <div className="flex justify-between text-lg">

            <span className="font-semibold">
              Expected Profit
            </span>

            <span
              className={
                profit >= 0
                  ? "text-green-600 font-bold"
                  : "text-red-600 font-bold"
              }
            >
              ₱{profit.toFixed(2)}
            </span>

          </div>

          {/* Profit Margin */}

          <div className="flex justify-between">

            <span>
              Profit Margin
            </span>

            <span
              className={
                profitMargin >= 0
                  ? "text-green-600 font-bold"
                  : "text-red-600 font-bold"
              }
            >
              {profitMargin.toFixed(2)}%
            </span>

          </div>

          {/* =========================
              SAVE / UPDATE
          ========================= */}

          <div className="flex justify-end mt-8">

            <button
              type="button"
              onClick={handleSaveRecipe}
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-xl font-semibold"
            >
              {editMode
                ? "Update Recipe"
                : "Save Recipe"}
            </button>

          </div>

        </div>

      </div>

      {/* =========================
          MODALS
      ========================= */}

      <SelectIngredientModal
        isOpen={ingredientModal}
        onClose={() => setIngredientModal(false)}
        ingredients={ingredients}
        onAdd={handleAddIngredient}
      />

      <SelectPackagingModal
        isOpen={packagingModal}
        onClose={() => setPackagingModal(false)}
        packaging={packaging}
        onAdd={handleAddPackaging}
      />

    </Layout>
  );
}
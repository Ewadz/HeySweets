import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";

import Layout from "../components/Layout";
import IngredientCard from "../components/IngredientCard";
import AddIngredientModal from "../components/AddIngredientModal";
import { useIngredients } from "../context/IngredientContext";

export default function Ingredients() {
  const {
    ingredients,
    addIngredient,
    updateIngredient,
    deleteIngredient,
  } = useIngredients();

  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIngredient, setEditingIngredient] = useState(null);

  const filteredIngredients = useMemo(() => {
    return ingredients.filter((ingredient) =>
      ingredient.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [ingredients, search]);

  const handleAddClick = () => {
    setEditingIngredient(null);
    setIsModalOpen(true);
  };

  const handleSave = (ingredient) => {
    if (editingIngredient) {
      updateIngredient({
        ...ingredient,
        id: editingIngredient.id,
      });
    } else {
      addIngredient(ingredient);
    }

    setEditingIngredient(null);
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this ingredient?")) {
      deleteIngredient(id);
    }
  };

  const handleEdit = (ingredient) => {
    setEditingIngredient(ingredient);
    setIsModalOpen(true);
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">

        {/* Header */}

        <div className="flex justify-between items-start gap-3">

          <div>

            <h1 className="text-4xl font-bold text-pink-600">
              Ingredients
            </h1>

            <p className="text-gray-500 mt-2">
              Manage all baking ingredients.
            </p>

          </div>
<button
  onClick={handleAddClick}
  className="bg-pink-500 hover:bg-pink-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl flex items-center gap-2 font-medium text-sm sm:text-base whitespace-nowrap"
>
  <Plus size={17} className="sm:w-[18px] sm:h-[18px]" />
  <span className="hidden sm:inline">Add Ingredient</span>
  <span className="sm:hidden">Add</span>
</button>

        </div>

        {/* Search */}

        <div className="relative mt-8">

          <Search
            className="absolute left-4 top-3 text-gray-400"
            size={20}
          />

          <input
            type="text"
            placeholder="Search ingredient..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 py-3 rounded-xl border border-pink-200"
          />

        </div>

        {/* Ingredient List */}

        {filteredIngredients.length === 0 ? (

          <div className="bg-white rounded-3xl shadow-md mt-8 p-12 text-center">

            <h2 className="text-2xl font-semibold text-gray-700">
              No Ingredients Yet
            </h2>

            <p className="text-gray-500 mt-2">
              Click "Add Ingredient" to start building your inventory.
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

            {filteredIngredients.map((ingredient) => (

              <IngredientCard
                key={ingredient.id}
                ingredient={ingredient}
                onEdit={() => handleEdit(ingredient)}
                onDelete={() => handleDelete(ingredient.id)}
              />

            ))}

          </div>

        )}

        <AddIngredientModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingIngredient(null);
          }}
          onSave={handleSave}
          ingredient={editingIngredient}
        />

      </div>
    </Layout>
  );
}
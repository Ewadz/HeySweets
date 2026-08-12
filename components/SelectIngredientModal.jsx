import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";

const units = {
  Weight: ["mg", "g", "kg"],
  Volume: ["mL", "L", "cup", "tbsp", "tsp"],
  Pieces: ["pc", "dozen", "tray", "pack"],
};

function convertToPurchaseUnit(quantity, fromUnit, purchaseUnit) {
  // Weight
  const weight = {
    mg: 0.000001,
    g: 0.001,
    kg: 1,
  };

  // Volume
  const volume = {
    mL: 0.001,
    L: 1,
    cup: 0.24,
    tbsp: 0.015,  
    tsp: 0.005,
  };

  // Pieces
  const pieces = {
    pc: 1,
    dozen: 12,
    tray: 30,
    pack: 1,
  };

  if (weight[fromUnit] && weight[purchaseUnit]) {
    return quantity * (weight[fromUnit] / weight[purchaseUnit]);
  }

  if (volume[fromUnit] && volume[purchaseUnit]) {
    return quantity * (volume[fromUnit] / volume[purchaseUnit]);
  }

  if (pieces[fromUnit] && pieces[purchaseUnit]) {
    return quantity * (pieces[fromUnit] / pieces[purchaseUnit]);
  }

  return quantity;
}

export default function SelectIngredientModal({
  isOpen,
  onClose,
  ingredients,
  onAdd,
}) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState("");
  const [useUnit, setUseUnit] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setSearch("");
      setSelected(null);
      setQuantity("");
      setUseUnit("");
    }
  }, [isOpen]);

  const filteredIngredients = useMemo(() => {
    return ingredients.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [ingredients, search]);

  if (!isOpen) return null;

  const handleSelect = (ingredient) => {
    setSelected(ingredient);
    setUseUnit(units[ingredient.measurementType][0]);
  };

  const handleAdd = () => {
    if (!selected) {
      alert("Please select an ingredient.");
      return;
    }

    if (!quantity || Number(quantity) <= 0) {
      alert("Enter a valid quantity.");
      return;
    }

    const convertedQuantity = convertToPurchaseUnit(
      Number(quantity),
      useUnit,
      selected.purchaseUnit
    );

    const costPerPurchaseUnit =
      selected.purchasePrice / selected.purchaseQuantity;

    const totalCost = convertedQuantity * costPerPurchaseUnit;

    onAdd({
      ingredientId: selected.id,
      name: selected.name,
      quantity: Number(quantity),
      unit: useUnit,
      cost: totalCost,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-3xl p-8 w-full max-w-xl">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold text-pink-600">
            Select Ingredient
          </h2>

          <button onClick={onClose}>
            <X />
          </button>

        </div>

        <input
          type="text"
          placeholder="Search ingredient..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-xl p-3 mb-5"
        />

        <div className="max-h-64 overflow-y-auto space-y-2">

          {filteredIngredients.map((item) => (

            <button
              key={item.id}
              onClick={() => handleSelect(item)}
              className={`w-full border rounded-xl p-4 text-left transition ${
                selected?.id === item.id
                  ? "border-pink-500 bg-pink-50"
                  : "border-gray-200"
              }`}
            >
              <div className="font-semibold">
                {item.name}
              </div>

              <div className="text-sm text-gray-500">
                ₱{item.purchasePrice} /
                {" "}
                {item.purchaseQuantity}
                {" "}
                {item.purchaseUnit}
              </div>

            </button>

          ))}

        </div>

        {selected && (

          <div className="mt-6 space-y-4">

            <div>

              <label className="font-medium">
                Quantity Used
              </label>

              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full border rounded-xl p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-medium">
                Unit
              </label>

              <select
                value={useUnit}
                onChange={(e) => setUseUnit(e.target.value)}
                className="w-full border rounded-xl p-3 mt-2"
              >
                {units[selected.measurementType].map((unit) => (
                  <option key={unit}>
                    {unit}
                  </option>
                ))}
              </select>

            </div>

          </div>

        )}

        <div className="flex justify-end gap-3 mt-8">

          <button
            onClick={onClose}
            className="bg-gray-200 px-6 py-3 rounded-xl"
          >
            Cancel
          </button>

          <button
            onClick={handleAdd}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl"
          >
            Add
          </button>

        </div>

      </div>

    </div>
  );
}
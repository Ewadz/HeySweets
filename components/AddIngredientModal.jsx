import { useEffect, useState } from "react";
import { X } from "lucide-react";

const units = {
  Weight: ["mg", "g", "kg"],
  Volume: ["mL", "L","cup","tsp","tbsp"],
  Pieces: ["pc", "dozen", "tray", "pack"],
};

export default function AddIngredientModal({
  isOpen,
  onClose,
  onSave,
  ingredient,
}) {
  const [form, setForm] = useState({
    name: "",
    measurementType: "Weight",
    purchaseQuantity: "",
    purchaseUnit: "kg",
    purchasePrice: "",
  });

  useEffect(() => {
    if (ingredient) {
      setForm(ingredient);
    } else {
      setForm({
        name: "",
        measurementType: "Weight",
        purchaseQuantity: "",
        purchaseUnit: "kg",
        purchasePrice: "",
      });
    }
  }, [ingredient, isOpen]);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      purchaseUnit: units[prev.measurementType][0],
    }));
  }, [form.measurementType]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (
      !form.name ||
      !form.purchaseQuantity ||
      !form.purchasePrice
    ) {
      alert("Please complete all fields.");
      return;
    }

    onSave({
      ...form,
      purchaseQuantity: Number(form.purchaseQuantity),
      purchasePrice: Number(form.purchasePrice),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-3xl p-8 w-full max-w-lg">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold text-pink-600">
            {ingredient ? "Edit Ingredient" : "Add Ingredient"}
          </h2>

          <button onClick={onClose}>
            <X />
          </button>

        </div>

        <div className="space-y-5">

          <div>

            <label className="font-medium">
              Ingredient Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-pink-200 rounded-xl p-3 mt-2"
            />

          </div>

          <div>

            <label className="font-medium">
              Measurement Type
            </label>

            <select
              name="measurementType"
              value={form.measurementType}
              onChange={handleChange}
              className="w-full border border-pink-200 rounded-xl p-3 mt-2"
            >
              <option>Weight</option>
              <option>Volume</option>
              <option>Pieces</option>
            </select>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div>

              <label className="font-medium">
                Purchase Quantity
              </label>

              <input
                type="number"
                name="purchaseQuantity"
                value={form.purchaseQuantity}
                onChange={handleChange}
                className="w-full border border-pink-200 rounded-xl p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-medium">
                Purchase Unit
              </label>

              <select
                name="purchaseUnit"
                value={form.purchaseUnit}
                onChange={handleChange}
                className="w-full border border-pink-200 rounded-xl p-3 mt-2"
              >
                {units[form.measurementType].map((unit) => (
                  <option key={unit}>{unit}</option>
                ))}
              </select>

            </div>

          </div>

          <div>

            <label className="font-medium">
              Purchase Price (₱)
            </label>

            <input
              type="number"
              name="purchasePrice"
              value={form.purchasePrice}
              onChange={handleChange}
              className="w-full border border-pink-200 rounded-xl p-3 mt-2"
            />

          </div>

        </div>

        <div className="flex justify-end gap-3 mt-8">

          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-gray-200"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-6 py-3 rounded-xl bg-pink-500 text-white"
          >
            Save
          </button>

        </div>

      </div>

    </div>
  );
}
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const units = ["pc", "dozen", "pack", "box", "set"];

export default function AddPackagingModal({
  isOpen,
  onClose,
  onSave,
  packaging,
}) {
  const [form, setForm] = useState({
    name: "",
    purchaseQuantity: "",
    purchaseUnit: "pc",
    purchasePrice: "",
  });

  useEffect(() => {
    if (packaging) {
      setForm({
        name: packaging.name || "",
        purchaseQuantity: packaging.purchaseQuantity || "",
        purchaseUnit: packaging.purchaseUnit || "pc",
        purchasePrice: packaging.purchasePrice || "",
      });
    } else {
      setForm({
        name: "",
        purchaseQuantity: "",
        purchaseUnit: "pc",
        purchasePrice: "",
      });
    }
  }, [packaging, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (
      !form.name.trim() ||
      !form.purchaseQuantity ||
      Number(form.purchaseQuantity) <= 0 ||
      !form.purchasePrice ||
      Number(form.purchasePrice) < 0
    ) {
      alert("Please complete all fields correctly.");
      return;
    }

    onSave({
      name: form.name.trim(),
      purchaseQuantity: Number(form.purchaseQuantity),
      purchaseUnit: form.purchaseUnit,
      purchasePrice: Number(form.purchasePrice),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-8 w-full max-w-lg">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-pink-600">
            {packaging ? "Edit Packaging" : "Add Packaging"}
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-5">

          {/* Packaging Name */}
          <div>
            <label className="font-medium">
              Packaging Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Cookie Box"
              className="w-full border border-pink-200 rounded-xl p-3 mt-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>

          {/* Quantity + Unit */}
          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="font-medium">
                Purchase Quantity
              </label>

              <input
                type="number"
                min="0"
                step="any"
                name="purchaseQuantity"
                value={form.purchaseQuantity}
                onChange={handleChange}
                placeholder="100"
                className="w-full border border-pink-200 rounded-xl p-3 mt-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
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
                className="w-full border border-pink-200 rounded-xl p-3 mt-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
              >
                {units.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Purchase Price */}
          <div>
            <label className="font-medium">
              Purchase Price (₱)
            </label>

            <input
              type="number"
              min="0"
              step="0.01"
              name="purchasePrice"
              value={form.purchasePrice}
              onChange={handleChange}
              placeholder="350"
              className="w-full border border-pink-200 rounded-xl p-3 mt-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>

        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-8">

          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-6 py-3 rounded-xl bg-pink-500 hover:bg-pink-600 text-white"
          >
            {packaging ? "Update" : "Save"}
          </button>

        </div>

      </div>
    </div>
  );
}
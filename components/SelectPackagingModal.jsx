import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";

export default function SelectPackagingModal({
  isOpen,
  onClose,
  packaging,
  onAdd,
}) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setSearch("");
      setSelected(null);
      setQuantity("");
    }
  }, [isOpen]);

  const filteredPackaging = useMemo(() => {
    return packaging.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [packaging, search]);

  if (!isOpen) return null;

  const handleAdd = () => {
    if (!selected) {
      alert("Please select a packaging item.");
      return;
    }

    if (!quantity || Number(quantity) <= 0) {
      alert("Enter a valid quantity.");
      return;
    }

    const costPerUnit =
      Number(selected.purchasePrice) /
      Number(selected.purchaseQuantity);

    const totalCost =
      costPerUnit * Number(quantity);

    onAdd({
      packagingId: selected.id,
      name: selected.name,
      quantity: Number(quantity),
      unit: selected.purchaseUnit,
      cost: totalCost,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">

      <div className="bg-white rounded-3xl p-8 w-full max-w-xl">

        {/* Header */}

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold text-pink-600">
            Select Packaging
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>

        </div>

        {/* Search */}

        <input
          type="text"
          placeholder="Search packaging..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-pink-200 rounded-xl px-4 py-3 mb-5 focus:outline-none focus:ring-2 focus:ring-pink-300"
        />

        {/* Packaging List */}

        <div className="max-h-64 overflow-y-auto space-y-2">

          {filteredPackaging.length === 0 ? (

            <div className="text-center py-8 text-gray-400">
              No packaging found.
            </div>

          ) : (

            filteredPackaging.map((item) => (

              <button
                key={item.id}
                onClick={() => setSelected(item)}
                className={`w-full text-left p-4 rounded-xl border transition ${
                  selected?.id === item.id
                    ? "border-pink-500 bg-pink-50"
                    : "border-gray-200 hover:border-pink-300"
                }`}
              >

                <div className="font-semibold">
                  {item.name}
                </div>

                <div className="text-sm text-gray-500 mt-1">
                  ₱{Number(item.purchasePrice).toFixed(2)}
                  {" / "}
                  {item.purchaseQuantity}
                  {" "}
                  {item.purchaseUnit}
                </div>

              </button>

            ))

          )}

        </div>

        {/* Quantity */}

        {selected && (

          <div className="mt-6">

            <label className="font-medium">
              Quantity Used ({selected.purchaseUnit})
            </label>

            <input
              type="number"
              min="0"
              step="any"
              value={quantity}
              onChange={(e) =>
                setQuantity(e.target.value)
              }
              placeholder="1"
              className="w-full border border-pink-200 rounded-xl px-4 py-3 mt-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />

            {quantity && Number(quantity) > 0 && (

              <div className="bg-pink-50 border border-pink-200 rounded-xl p-4 mt-4">

                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Packaging Cost
                  </span>

                  <span className="font-bold text-pink-600">
                    ₱
                    {(
                      (Number(selected.purchasePrice) /
                        Number(selected.purchaseQuantity)) *
                      Number(quantity)
                    ).toFixed(2)}
                  </span>

                </div>

              </div>

            )}

          </div>

        )}

        {/* Buttons */}

        <div className="flex justify-end gap-3 mt-8">

          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={handleAdd}
            className="px-6 py-3 rounded-xl bg-pink-500 hover:bg-pink-600 text-white"
          >
            Add
          </button>

        </div>

      </div>

    </div>
  );
}
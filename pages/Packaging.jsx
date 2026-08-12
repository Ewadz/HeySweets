import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";

import Layout from "../components/Layout";
import AddPackagingModal from "../components/AddPackagingModal";
import PackagingCard from "../components/PackagingCard";
import { usePackaging } from "../context/PackagingContext";

export default function Packaging() {
  const {
    packaging,
    addPackaging,
    updatePackaging,
    deletePackaging,
  } = usePackaging();

  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPackaging, setEditingPackaging] = useState(null);

  const filteredPackaging = useMemo(() => {
    return packaging.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [packaging, search]);

  const handleAddClick = () => {
    setEditingPackaging(null);
    setIsModalOpen(true);
  };

  const handleSave = (item) => {
    if (editingPackaging) {
      updatePackaging({
        ...item,
        id: editingPackaging.id,
      });
    } else {
      addPackaging(item);
    }

    setEditingPackaging(null);
    setIsModalOpen(false);
  };

  const handleEdit = (item) => {
    setEditingPackaging(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this packaging?")) {
      deletePackaging(id);
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">

        {/* Header */}

        <div className="flex justify-between items-start gap-3">

          <div>
            <h1 className="text-4xl font-bold text-pink-600">
              Packaging
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your bakery packaging.
            </p>
          </div>

         <button
  onClick={handleAddClick}
  className="bg-pink-500 hover:bg-pink-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl flex items-center gap-2 font-medium text-sm sm:text-base whitespace-nowrap"
>
  <Plus size={17} className="sm:w-[18px] sm:h-[18px]" />
  <span className="hidden sm:inline">Add Packaging</span>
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
            placeholder="Search packaging..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 py-3 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
          />

        </div>

        {/* Packaging List */}

        {filteredPackaging.length === 0 ? (

          <div className="bg-white rounded-3xl shadow-md mt-8 p-12 text-center">

            <h2 className="text-2xl font-semibold text-gray-700">
              No Packaging Yet
            </h2>

            <p className="text-gray-500 mt-2">
              Click "Add Packaging" to start adding your packaging inventory.
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

            {filteredPackaging.map((item) => (

              <PackagingCard
                key={item.id}
                packaging={item}
                onEdit={() => handleEdit(item)}
                onDelete={() => handleDelete(item.id)}
              />

            ))}

          </div>

        )}

        <AddPackagingModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingPackaging(null);
          }}
          onSave={handleSave}
          packaging={editingPackaging}
        />

      </div>
    </Layout>
  );
}
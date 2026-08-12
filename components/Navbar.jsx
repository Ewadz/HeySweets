import { Menu } from "lucide-react";

export default function Navbar({ onMenuClick }) {
  return (
    <header className="bg-white border-b border-pink-100 px-4 sm:px-6 lg:px-8 py-4 flex items-center">
      
      {/* Mobile Menu Button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden mr-4 p-2 rounded-lg text-pink-600 hover:bg-pink-50 transition-colors"
        aria-label="Open menu"
      >
        <Menu size={26} />
      </button>

      {/* Welcome Text */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
          Welcome Back! 💕
        </h1>

        <p className="text-gray-500 text-sm">
          Manage your bakery recipes with ease.
        </p>
      </div>

    </header>
  );
}
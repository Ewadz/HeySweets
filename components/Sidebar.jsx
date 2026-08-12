import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Package,
  Box,
  BarChart3,
  Settings,
  X,
} from "lucide-react";

import logo from "../assets/logo.png";

const links = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Recipes",
    path: "/recipes",
    icon: BookOpen,
  },
  {
    name: "Ingredients",
    path: "/ingredients",
    icon: Package,
  },
  {
    name: "Packaging",
    path: "/packaging",
    icon: Box,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: BarChart3,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky
          top-0 left-0
          z-50
          h-screen
          w-72
          bg-pink-500
          text-white
          flex flex-col
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
          shrink-0
        `}
      >

        {/* Logo */}
        <div className="p-6 lg:p-8 border-b border-pink-400 flex flex-col items-center relative">

          {/* Close button - mobile only */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 lg:hidden text-white hover:text-pink-100"
          >
            <X size={24} />
          </button>

          <img
            src={logo}
            alt="Hey Sweets Logo"
            className="w-36 sm:w-40 lg:w-44 h-auto rounded-2xl"
          />

          <p className="mt-3 text-pink-100 text-xs sm:text-sm tracking-widest uppercase text-center">
            Bakery Recipe Manager
          </p>

        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 lg:px-5 py-5 lg:py-6 space-y-2 overflow-y-auto">

          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "bg-white text-pink-600 shadow-lg"
                      : "hover:bg-pink-400"
                  }`
                }
              >
                <Icon size={20} />

                <span className="font-medium">
                  {link.name}
                </span>
              </NavLink>
            );
          })}

        </nav>

        {/* Footer */}
        <div className="border-t border-pink-400 p-4 lg:p-5 text-center">

          <p className="text-xs text-pink-100">
            Made with ❤️ for Hey Sweets
          </p>

          <p className="text-xs text-pink-200 mt-1">
            Version 1.0
          </p>

        </div>

      </aside>
    </>
  );
}
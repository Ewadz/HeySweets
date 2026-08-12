import { useState } from "react";
import Layout from "../components/Layout";

import {
  collection,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "../firebase/config";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [loading, setLoading] = useState(false);

  // =========================
  // CLEAR FIREBASE COLLECTION
  // =========================

  const clearCollection = async (collectionName, label) => {
    const confirmed = window.confirm(
      `Are you sure you want to clear all ${label}? This cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setLoading(true);

      const collectionRef = collection(
        db,
        collectionName
      );

      const snapshot = await getDocs(collectionRef);

      const deletePromises = snapshot.docs.map(
        (document) =>
          deleteDoc(
            doc(
              db,
              collectionName,
              document.id
            )
          )
      );

      await Promise.all(deletePromises);

      alert(`${label} cleared successfully!`);
    } catch (error) {
      console.error(
        `Error clearing ${label}:`,
        error
      );

      alert(
        `Failed to clear ${label}. Please try again.`
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // CLEAR RECIPES
  // =========================

  const clearRecipes = () => {
    clearCollection("recipes", "recipes");
  };

  // =========================
  // CLEAR INGREDIENTS
  // =========================

  const clearIngredients = () => {
    clearCollection(
      "ingredients",
      "ingredients"
    );
  };

  // =========================
  // CLEAR PACKAGING
  // =========================

  const clearPackaging = () => {
    clearCollection(
      "packaging",
      "packaging"
    );
  };

  // =========================
  // RESET EVERYTHING
  // =========================

  const resetAllData = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset ALL application data? This will delete all recipes, ingredients, and packaging."
    );

    if (!confirmed) return;

    try {
      setLoading(true);

      const collections = [
        "recipes",
        "ingredients",
        "packaging",
      ];

      for (const collectionName of collections) {
        const collectionRef = collection(
          db,
          collectionName
        );

        const snapshot = await getDocs(
          collectionRef
        );

        const deletePromises =
          snapshot.docs.map((document) =>
            deleteDoc(
              doc(
                db,
                collectionName,
                document.id
              )
            )
          );

        await Promise.all(deletePromises);
      }

      alert("All application data has been reset!");
    } catch (error) {
      console.error(
        "Error resetting application data:",
        error
      );

      alert(
        "Failed to reset all data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>

      {/* =========================
          HEADER
      ========================= */}

      <div>
        <h1 className="text-4xl font-bold text-pink-600">
          Settings
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your application settings and data.
        </p>
      </div>

      {/* =========================
          APPLICATION
      ========================= */}

      <div className="bg-white rounded-3xl shadow-md p-8 mt-8">

        <h2 className="text-2xl font-bold text-pink-600 mb-6">
          Application
        </h2>

        <div className="flex items-center justify-between">

          <div>
            <p className="font-semibold">
              Notifications
            </p>

            <p className="text-sm text-gray-500 mt-1">
              Enable application notifications.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setNotifications(
                !notifications
              )
            }
            className={`relative w-14 h-7 rounded-full transition ${
              notifications
                ? "bg-pink-500"
                : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${
                notifications
                  ? "left-8"
                  : "left-1"
              }`}
            />
          </button>

        </div>

      </div>

      {/* =========================
          DATA MANAGEMENT
      ========================= */}

      <div className="bg-white rounded-3xl shadow-md p-8 mt-8">

        <h2 className="text-2xl font-bold text-pink-600 mb-6">
          Data Management
        </h2>

        <div className="space-y-5">

          {/* Recipes */}

          <div className="flex items-center justify-between border-b pb-5">

            <div>
              <p className="font-semibold">
                Clear Recipes
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Remove all saved recipes from
                Firebase.
              </p>
            </div>

            <button
              type="button"
              onClick={clearRecipes}
              disabled={loading}
              className="border border-red-300 text-red-500 hover:bg-red-50 px-5 py-2 rounded-xl disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Clear"}
            </button>

          </div>

          {/* Ingredients */}

          <div className="flex items-center justify-between border-b pb-5">

            <div>
              <p className="font-semibold">
                Clear Ingredients
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Remove all saved ingredients from
                Firebase.
              </p>
            </div>

            <button
              type="button"
              onClick={clearIngredients}
              disabled={loading}
              className="border border-red-300 text-red-500 hover:bg-red-50 px-5 py-2 rounded-xl disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Clear"}
            </button>

          </div>

          {/* Packaging */}

          <div className="flex items-center justify-between border-b pb-5">

            <div>
              <p className="font-semibold">
                Clear Packaging
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Remove all saved packaging from
                Firebase.
              </p>
            </div>

            <button
              type="button"
              onClick={clearPackaging}
              disabled={loading}
              className="border border-red-300 text-red-500 hover:bg-red-50 px-5 py-2 rounded-xl disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Clear"}
            </button>

          </div>

          {/* Reset All */}

          <div className="pt-2">

            <p className="font-semibold text-red-600">
              Reset All Data
            </p>

            <p className="text-sm text-gray-500 mt-1 mb-4">
              Permanently remove all recipes,
              ingredients, and packaging from
              Firebase.
            </p>

            <button
              type="button"
              onClick={resetAllData}
              disabled={loading}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50"
            >
              {loading
                ? "Resetting..."
                : "Reset All Data"}
            </button>

          </div>

        </div>

      </div>

      {/* =========================
          ABOUT
      ========================= */}

      <div className="bg-white rounded-3xl shadow-md p-8 mt-8 mb-10">

        <h2 className="text-2xl font-bold text-pink-600 mb-6">
          About
        </h2>

        <div className="space-y-3 text-gray-600">

          <p>
            <span className="font-semibold text-gray-800">
              Bakery Manager
            </span>
          </p>

          <p>
            A simple bakery management application
            for managing recipes, ingredients,
            packaging, costs, and estimated profits.
          </p>

          <p className="text-sm text-gray-400">
            Version 1.0.0
          </p>

        </div>

      </div>

    </Layout>
  );
}
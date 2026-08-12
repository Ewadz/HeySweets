import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../firebase/config";

const RecipeContext = createContext();

export function RecipeProvider({ children }) {
  const [recipes, setRecipes] = useState([]);

  // =========================
  // LOAD RECIPES FROM FIREBASE
  // =========================

  useEffect(() => {
    const recipesRef = collection(db, "recipes");

    const unsubscribe = onSnapshot(
      recipesRef,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setRecipes(data);
      },
      (error) => {
        console.error("Error loading recipes:", error);
      }
    );

    return () => unsubscribe();
  }, []);

  // =========================
  // ADD RECIPE
  // =========================

  const addRecipe = async (recipe) => {
    try {
      await addDoc(
        collection(db, "recipes"),
        recipe
      );
    } catch (error) {
      console.error("Error adding recipe:", error);
      alert("Failed to save recipe.");
    }
  };

  // =========================
  // UPDATE RECIPE
  // =========================

  const updateRecipe = async (updatedRecipe) => {
    try {
      const recipeRef = doc(
        db,
        "recipes",
        updatedRecipe.id
      );

      const { id, ...data } = updatedRecipe;

      await updateDoc(recipeRef, data);
    } catch (error) {
      console.error("Error updating recipe:", error);
      alert("Failed to update recipe.");
    }
  };

  // =========================
  // DELETE RECIPE
  // =========================

  const deleteRecipe = async (id) => {
    try {
      await deleteDoc(
        doc(db, "recipes", id)
      );
    } catch (error) {
      console.error("Error deleting recipe:", error);
      alert("Failed to delete recipe.");
    }
  };

  return (
    <RecipeContext.Provider
      value={{
        recipes,
        addRecipe,
        updateRecipe,
        deleteRecipe,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  const context = useContext(RecipeContext);

  if (!context) {
    throw new Error(
      "useRecipes must be used inside RecipeProvider"
    );
  }

  return context;
}
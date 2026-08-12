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

const IngredientContext = createContext();

export function IngredientProvider({ children }) {
  const [ingredients, setIngredients] = useState([]);

  useEffect(() => {
    const ingredientsRef = collection(db, "ingredients");

    const unsubscribe = onSnapshot(
      ingredientsRef,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setIngredients(data);
      },
      (error) => {
        console.error("Error loading ingredients:", error);
      }
    );

    return () => unsubscribe();
  }, []);

  const addIngredient = async (ingredient) => {
    try {
      await addDoc(collection(db, "ingredients"), ingredient);
    } catch (error) {
      console.error("Error adding ingredient:", error);
      alert("Failed to add ingredient.");
    }
  };

  const updateIngredient = async (updatedIngredient) => {
    try {
      const ingredientRef = doc(
        db,
        "ingredients",
        updatedIngredient.id
      );

      const { id, ...data } = updatedIngredient;

      await updateDoc(ingredientRef, data);
    } catch (error) {
      console.error("Error updating ingredient:", error);
      alert("Failed to update ingredient.");
    }
  };

  const deleteIngredient = async (id) => {
    try {
      await deleteDoc(
        doc(db, "ingredients", id)
      );
    } catch (error) {
      console.error("Error deleting ingredient:", error);
      alert("Failed to delete ingredient.");
    }
  };

  return (
    <IngredientContext.Provider
      value={{
        ingredients,
        addIngredient,
        updateIngredient,
        deleteIngredient,
      }}
    >
      {children}
    </IngredientContext.Provider>
  );
}

export function useIngredients() {
  const context = useContext(IngredientContext);

  if (!context) {
    throw new Error(
      "useIngredients must be used inside IngredientProvider"
    );
  }

  return context;
}
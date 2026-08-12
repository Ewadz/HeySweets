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

const PackagingContext = createContext();

export function PackagingProvider({ children }) {
  const [packaging, setPackaging] = useState([]);

  // Load packaging from Firebase
  useEffect(() => {
    const packagingRef = collection(db, "packaging");

    const unsubscribe = onSnapshot(
      packagingRef,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setPackaging(data);
      },
      (error) => {
        console.error("Error loading packaging:", error);
      }
    );

    return () => unsubscribe();
  }, []);

  // Add packaging
  const addPackaging = async (item) => {
    try {
      await addDoc(
        collection(db, "packaging"),
        item
      );
    } catch (error) {
      console.error("Error adding packaging:", error);
      alert("Failed to add packaging.");
    }
  };

  // Update packaging
  const updatePackaging = async (updatedItem) => {
    try {
      const packagingRef = doc(
        db,
        "packaging",
        updatedItem.id
      );

      const { id, ...data } = updatedItem;

      await updateDoc(packagingRef, data);
    } catch (error) {
      console.error("Error updating packaging:", error);
      alert("Failed to update packaging.");
    }
  };

  // Delete packaging
  const deletePackaging = async (id) => {
    try {
      await deleteDoc(
        doc(db, "packaging", id)
      );
    } catch (error) {
      console.error("Error deleting packaging:", error);
      alert("Failed to delete packaging.");
    }
  };

  return (
    <PackagingContext.Provider
      value={{
        packaging,
        addPackaging,
        updatePackaging,
        deletePackaging,
      }}
    >
      {children}
    </PackagingContext.Provider>
  );
}

export function usePackaging() {
  const context = useContext(PackagingContext);

  if (!context) {
    throw new Error(
      "usePackaging must be used inside PackagingProvider"
    );
  }

  return context;
}
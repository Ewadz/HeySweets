import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { IngredientProvider } from "./context/IngredientContext";
import { PackagingProvider } from "./context/PackagingContext";
import { RecipeProvider } from "./context/RecipeContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <IngredientProvider>
      <PackagingProvider>
        <RecipeProvider>
          <App />
        </RecipeProvider>
      </PackagingProvider>
    </IngredientProvider>
  </React.StrictMode>
);
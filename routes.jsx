import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Recipes from "./pages/Recipes";
import NewRecipe from "./pages/NewRecipe";
import Ingredients from "./pages/Ingredients";
import Packaging from "./pages/Packaging";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import RecipeDetails from "./pages/RecipeDetails";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipes/new" element={<NewRecipe />} />
         <Route path="/recipes/:id"element={<RecipeDetails />}/>
        <Route path="/ingredients" element={<Ingredients />} />
        <Route path="/packaging" element={<Packaging />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}
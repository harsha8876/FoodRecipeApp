import { createSlice } from "@reduxjs/toolkit";
import recipes from "../components/recipes";

const initialState = {
  recipes: recipes,
  favoriteRecipes: [],
  customRecipes: [],
};

const favoritesSlice = createSlice({
  name: "recipesData",
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const recipeId = action.payload;
      const recipe = state.recipes.find((item) => item.id === recipeId);

      if (recipe) {
        recipe.isFavorite = !recipe.isFavorite;

        if (recipe.isFavorite) {
          state.favoriteRecipes.push(recipe);
        } else {
          state.favoriteRecipes = state.favoriteRecipes.filter(
            (item) => item.id !== recipeId
          );
        }
      }

      const customRecipe = state.customRecipes.find((item) => item.id === recipeId);

      if (customRecipe) {
        customRecipe.isFavorite = !customRecipe.isFavorite;

        if (customRecipe.isFavorite) {
          const alreadyExists = state.favoriteRecipes.find(
            (item) => item.id === recipeId
          );
          if (!alreadyExists) {
            state.favoriteRecipes.push(customRecipe);
          }
        } else {
          state.favoriteRecipes = state.favoriteRecipes.filter(
            (item) => item.id !== recipeId
          );
        }
      }
    },

    addCustomRecipe: (state, action) => {
      const newRecipe = {
        ...action.payload,
        id: Date.now().toString(),
        isFavorite: false,
        isCustom: true,
      };
      state.customRecipes.push(newRecipe);
    },

    deleteCustomRecipe: (state, action) => {
      const recipeId = action.payload;
      state.customRecipes = state.customRecipes.filter(
        (item) => item.id !== recipeId
      );
      state.favoriteRecipes = state.favoriteRecipes.filter(
        (item) => item.id !== recipeId
      );
    },
  },
});

export const { toggleFavorite, addCustomRecipe, deleteCustomRecipe } =
  favoritesSlice.actions;

export default favoritesSlice.reducer;
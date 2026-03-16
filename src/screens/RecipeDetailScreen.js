import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite, deleteCustomRecipe } from "../redux/favoritesSlice";

export default function RecipeDetailScreen({ route, navigation }) {
  const { recipe } = route.params;
  const dispatch = useDispatch();

  const allRecipes = useSelector((state) => [
    ...state.recipesData.recipes,
    ...state.recipesData.customRecipes,
  ]);

  const currentRecipe =
    allRecipes.find((item) => item.id === recipe.id) || recipe;

  const handleDelete = () => {
    Alert.alert("Delete Recipe", "Are you sure you want to delete this recipe?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          dispatch(deleteCustomRecipe(currentRecipe.id));
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: currentRecipe.image }} style={styles.image} />

      <TouchableOpacity
        style={styles.favoriteBtn}
        onPress={() => dispatch(toggleFavorite(currentRecipe.id))}
      >
        <Ionicons
          name={currentRecipe.isFavorite ? "heart" : "heart-outline"}
          size={28}
          color="red"
        />
      </TouchableOpacity>

      <Text style={styles.title}>{currentRecipe.name}</Text>
      <Text style={styles.category}>{currentRecipe.category}</Text>

      <View style={styles.infoRow}>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>{currentRecipe.time}</Text>
        </View>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>{currentRecipe.servings}</Text>
        </View>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>{currentRecipe.calories}</Text>
        </View>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>{currentRecipe.difficulty}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {currentRecipe.ingredients.map((item, index) => (
        <View key={index} style={styles.ingredientBox}>
          <Text style={styles.ingredientText}>• {item}</Text>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Steps</Text>
      <Text style={styles.steps}>{currentRecipe.steps}</Text>

      {currentRecipe.isCustom && (
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Text style={styles.deleteBtnText}>Delete Recipe</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  image: {
    width: "100%",
    height: 280,
    borderRadius: 20,
  },
  favoriteBtn: {
    position: "absolute",
    top: 30,
    right: 30,
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 8,
    elevation: 3,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 18,
    color: "#333",
  },
  category: {
    fontSize: 17,
    color: "#777",
    marginBottom: 18,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    flexWrap: "wrap",
  },
  infoBox: {
    backgroundColor: "#f4f4f4",
    width: "23%",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  infoText: {
    fontSize: 13,
    fontWeight: "600",
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 14,
  },
  ingredientBox: {
    backgroundColor: "#f8f1dc",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  ingredientText: {
    fontSize: 16,
  },
  steps: {
    fontSize: 16,
    lineHeight: 25,
    color: "#444",
  },
  deleteBtn: {
    backgroundColor: "red",
    padding: 14,
    borderRadius: 12,
    marginTop: 24,
    alignItems: "center",
    marginBottom: 30,
  },
  deleteBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
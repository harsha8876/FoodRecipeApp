import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function MyRecipeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.homeBtn}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.btnText}>Back to Home</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate("RecipesForm")}
      >
        <Text style={styles.btnText}>Add New Recipe</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.viewBtn}
        onPress={() => navigation.navigate("CustomRecipes")}
      >
        <Text style={styles.viewBtnText}>View My Recipes</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#efefef",
    padding: 16,
    justifyContent: "center",
  },
  homeBtn: {
    backgroundColor: "#4f5b6e",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
  },
  addBtn: {
    backgroundColor: "#f4a300",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
  },
  viewBtn: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  btnText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
  viewBtnText: {
    color: "#333",
    fontSize: 17,
    fontWeight: "bold",
  },
});
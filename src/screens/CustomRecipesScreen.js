import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { useSelector } from "react-redux";

export default function CustomRecipesScreen({ navigation }) {
  const customRecipes = useSelector((state) => state.recipesData.customRecipes);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Food</Text>

      {customRecipes.length === 0 ? (
        <Text style={styles.emptyText}>No recipes added yet.</Text>
      ) : (
        <FlatList
          data={customRecipes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate("RecipeDetail", { recipe: item })}
            >
              <Image source={{ uri: item.image }} style={styles.image} />
              <View style={styles.textBox}>
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.category}>{item.category}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate("RecipesForm")}
      >
        <Text style={styles.addBtnText}>Add New Recipe</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    padding: 16,
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    color: "#666",
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
    alignItems: "center",
    elevation: 2,
  },
  image: {
    width: 75,
    height: 75,
    borderRadius: 12,
  },
  textBox: {
    marginLeft: 12,
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  category: {
    fontSize: 15,
    color: "#777",
    marginTop: 4,
  },
  addBtn: {
    backgroundColor: "#f4a300",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  addBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
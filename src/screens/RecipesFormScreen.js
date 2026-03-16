import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useDispatch } from "react-redux";
import { addCustomRecipe } from "../redux/favoritesSlice";

export default function RecipesFormScreen({ navigation }) {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [image, setImage] = useState("");

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSaveRecipe = () => {
    if (!name || !category || !ingredients || !steps || !image) {
      Alert.alert("Missing Fields", "Please fill all fields and upload an image.");
      return;
    }

    const newRecipe = {
      name,
      category,
      image,
      ingredients: ingredients.split(",").map((item) => item.trim()),
      steps,
      time: "30 Mins",
      servings: "02 Servings",
      calories: "150 Cal",
      difficulty: "Easy",
    };

    dispatch(addCustomRecipe(newRecipe));
    Alert.alert("Success", "Recipe added successfully.");
    navigation.navigate("CustomRecipes");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Add Your Recipe</Text>

      <TouchableOpacity style={styles.imageBox} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image }} style={styles.previewImage} />
        ) : (
          <Text style={styles.imageText}>Upload Recipe Image</Text>
        )}
      </TouchableOpacity>

      <TextInput
        placeholder="Recipe Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Category"
        style={styles.input}
        value={category}
        onChangeText={setCategory}
      />

      <TextInput
        placeholder="Ingredients (comma separated)"
        style={styles.input}
        value={ingredients}
        onChangeText={setIngredients}
      />

      <TextInput
        placeholder="Steps"
        multiline
        style={[styles.input, styles.textArea]}
        value={steps}
        onChangeText={setSteps}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSaveRecipe}>
        <Text style={styles.saveText}>Save Recipe</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#efefef",
    padding: 16,
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },
  imageBox: {
    height: 200,
    borderRadius: 14,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    overflow: "hidden",
  },
  imageText: {
    color: "#777",
    fontSize: 16,
  },
  previewImage: {
    width: "100%",
    height: "100%",
  },
  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
    fontSize: 16,
  },
  textArea: {
    height: 120,
    textAlignVertical: "top",
  },
  saveBtn: {
    backgroundColor: "#f4a300",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 30,
  },
  saveText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 17,
  },
});
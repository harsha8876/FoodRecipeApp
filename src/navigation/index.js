import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import WelcomeScreen from "../screens/WelcomeScreen";
import HomeScreen from "../screens/HomeScreen";
import FavoriteScreen from "../screens/FavoriteScreen";
import MyRecipeScreen from "../screens/MyRecipeScreen";
import RecipeDetailScreen from "../screens/RecipeDetailScreen";
import RecipesFormScreen from "../screens/RecipesFormScreen";
import CustomRecipesScreen from "../screens/CustomRecipesScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#f4a300",
        tabBarInactiveTintColor: "#666",
        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName = "home";

          if (route.name === "Home") iconName = "home";
          if (route.name === "Favorites") iconName = "heart";
          if (route.name === "My Recipes") iconName = "restaurant";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Favorites" component={FavoriteScreen} />
      <Tab.Screen name="My Recipes" component={MyRecipeScreen} />
    </Tab.Navigator>
  );
}

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="MainTabs"
          component={BottomTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="RecipeDetail"
          component={RecipeDetailScreen}
          options={{ title: "Recipe Details" }}
        />
        <Stack.Screen
          name="RecipesForm"
          component={RecipesFormScreen}
          options={{ title: "Add New Recipe" }}
        />
        <Stack.Screen
          name="CustomRecipes"
          component={CustomRecipesScreen}
          options={{ title: "My Food" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.circleOuter}>
        <View style={styles.circleInner}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/3595/3595455.png",
            }}
            style={styles.logo}
          />
        </View>
      </View>

      <Text style={styles.title}>Foodie</Text>
      <Text style={styles.subtitle}>your food recipe app</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace("MainTabs")}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4b41a",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  circleOuter: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#f6cb56",
    justifyContent: "center",
    alignItems: "center",
  },
  circleInner: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#f9da84",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 90,
    height: 90,
  },
  title: {
    fontSize: 44,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 40,
  },
  subtitle: {
    fontSize: 18,
    color: "#fff",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#fff",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 14,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#f4a300",
  },
});
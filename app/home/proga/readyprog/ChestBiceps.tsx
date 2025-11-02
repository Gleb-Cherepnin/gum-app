import React from "react";
import { SafeAreaView, View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const ChestBiceps = () => {
  const router = useRouter();

  const exercises = [
    "Barbell Bench Press",
    "Decline Barbell Bench Press",
    "Incline Barbell Bench Press",
    "EZ Bar Bicep Curl",
    "Dumbbell Bicep Curl",
    "Row",
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Back arrow */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push("/home/proga/readyprog/ReadyProgram")}
        >
          <Ionicons name="arrow-back-outline" size={28} color="#fff" />
        </TouchableOpacity>

        {/* Exercises */}
        {exercises.map((exercise, index) => (
          <View key={index} style={styles.box}>
            <Text style={styles.boxText}>{exercise}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  content: { paddingTop: 60, paddingHorizontal: 20 },
  backButton: { marginBottom: 20 },
  box: {
    width: 360,
    height: 50,
    backgroundColor: "#1C1C1E",
    borderRadius: 10,
    justifyContent: "center",
    paddingLeft: 10,
    marginBottom: 15,
  },
  boxText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});

export default ChestBiceps;

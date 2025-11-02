import React from "react";
import { SafeAreaView, View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const ReadyProgram = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Back arrow */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.push("/home/proga/program")}>
            <Ionicons name="arrow-back-outline" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Ready Program - 3 Days</Text>
        </View>

        {/* Workout category buttons */}
        <TouchableOpacity style={styles.box} onPress={() => router.push("/home/proga/readyprog/ChestBiceps")}>
          <Text style={styles.boxText}>Chest & Biceps</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box} onPress={() => router.push("/home/proga/readyprog/LegsShoulders")}>
          <Text style={styles.boxText}>Legs & Shoulders</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box} onPress={() => router.push("/home/proga/readyprog/BackTriceps")}>
          <Text style={styles.boxText}>Back & Triceps</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  content: {
    paddingTop: 60,
    paddingHorizontal: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 15,
  },
  box: {
    width: 360,
    height: 50,
    backgroundColor: "#1C1C1E",
    borderRadius: 10,
    justifyContent: "center",
    marginBottom: 15,
    paddingLeft: 10,
  },
  boxText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 2,
  },
});

export default ReadyProgram;

import React from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const Question7 = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>How to set a goal?</Text>
        <Text style={styles.text}>
          This app is designed to help you track your real progress. It shows how much total weight you’ve lifted this month, how your working weights grow, how long you train, and how active you are overall.
          {"\n\n"}
          But the goal itself — that’s up to you. Maybe you want to build strength, gain muscle, improve endurance, or simply feel better every day.
          {"\n\n"}
          The app will show your actual results and help you see how far you’ve come. From there, it’s your choice — keep moving toward what you want to achieve.
          {"\n\n"}
          💡 A goal isn’t just a number. It’s the direction you’re growing in.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", paddingTop: 60 },
  backButton: { position: "absolute", top: 70, left: 10, zIndex: 10 },
  content: { marginTop: 120, paddingHorizontal: 20 },
  title: { color: "#fff", fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  text: { color: "#ccc", fontSize: 16, lineHeight: 22 },
});

export default Question7;

import React from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const Question1 = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Do I need to pay to use the app?</Text>
        <Text style={styles.text}>
          On the main screen, open the “Workout Plan” section — there you can choose ready-made programs 
          for beginners, advanced users, or specific goals (for example, endurance or strength).
          {"\n\n"}
          If you want, you can create your own plan: just select the exercises you need, 
          the number of sets, and the training days. The app will help you properly distribute 
          the workload and track your progress.
          {"\n\n"}
          Using the app is completely free. Everything here is made for convenience and simplicity — 
          no subscriptions, no limitations, and no annoying ads.
          {"\n\n"}
          I’ve been training for several years and have tried many fitness apps. 
          Most of them are overloaded, paid, or just inconvenient to use. 
          That’s why I made this app the way I wanted it myself — simple, clear, and genuinely useful.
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

export default Question1;

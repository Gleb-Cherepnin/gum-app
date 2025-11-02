import React from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const Question6 = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>How many times a week should I train?</Text>
        <Text style={styles.text}>
          It all depends on your goals and fitness level. If you’re just starting out, three workouts per week are enough. This way your muscles will have time to recover, and your body will adapt to the load without fatigue.
          {"\n\n"}
          If you already have some experience, you can train 4–5 times a week, alternating muscle groups. The key is — don’t try to do everything at once. Less but consistent is better.
          {"\n\n"}
          Another important thing — rest. It’s just as crucial as training itself. Without proper recovery, muscles don’t grow — they just stay tired and overloaded.
          {"\n\n"}
          Personally, I follow one simple rule: train in a way that makes you want to come back tomorrow. It’s better to make small progress every day than to go all out once and quit a week later.
          {"\n\n"}
          💡 Optimal routine: 3–4 workouts per week is the golden balance. The most important thing is consistency and the desire to keep moving forward.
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

export default Question6;

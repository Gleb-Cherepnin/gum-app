import React from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const Question3 = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>How can I change the difficulty level?</Text>
        <Text style={styles.text}>
          The app already includes ready-made programs for different fitness levels — from beginners to advanced athletes. Just open the “Workout Plan” section and choose the level that fits you best.
          {"\n\n"}
          If you're just starting out, it's better to begin with the basic programs — they’ll help you strengthen your muscles and learn proper exercise technique without overloading your body.
          {"\n\n"}
          And if you’ve been training for a while, you can create your own custom plan. Simply select the exercises, number of sets, and repetitions — and build a routine tailored to your goals.
          {"\n\n"}
          This approach lets you progress at your own pace: gradually increase the load, add more complex exercises, and track your improvement. Everything is simple and flexible.
          {"\n\n"}
          💪 The main thing — listen to your body. It’s better to train consistently and with enjoyment than to chase heavy weights and end up injured.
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

export default Question3;

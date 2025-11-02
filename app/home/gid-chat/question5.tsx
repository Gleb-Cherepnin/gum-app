import React from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const Question2 = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Can I work out at home?</Text>
        <Text style={styles.text}>
          Yes, absolutely! The app is fully suitable for home workouts. All exercises are divided into categories — some require minimal equipment, and others can be done completely without it.
          {"\n\n"}
          If you don’t have dumbbells, a barbell, or gym machines — no problem. In the exercise section, you’ll find many bodyweight options: squats, push-ups, planks, abs, stretching, and cardio.
          {"\n\n"}
          The program automatically adjusts the load and offers exercises that fit your home setup, so you can progress even without a gym.
          {"\n\n"}
          The main thing is to make a little space and train regularly. Even 20–30 minutes a day at home will bring great results if you stay consistent.
          {"\n\n"}
          💡 Tip: for more comfort, use a mat, water bottles as dumbbells, or a chair for some exercises — that’s more than enough to get started.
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

export default Question2;

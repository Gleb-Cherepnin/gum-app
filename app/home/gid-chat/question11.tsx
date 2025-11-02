import React from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const Question10 = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Can I connect a fitness tracker?</Text>
        <Text style={styles.text}>
          Currently, the app does not support connecting fitness trackers or smartwatches.
          {"\n\n"}
          However, this feature may be added in the future — to automatically track steps, 
          heart rate, and activity during workouts. This will make your stats even more accurate 
          and convenient.
          {"\n\n"}
          For now, all data is entered manually, so you can fully control your progress and see 
          how your results truly improve.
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

export default Question10;

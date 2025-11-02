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
        <Text style={styles.title}>Are there any age restrictions?</Text>
        <Text style={styles.text}>
          The app has no strict age restrictions — anyone who wants to improve their health and physical fitness can train.
          {"\n\n"}
          However, it’s important to consider your body’s characteristics: children and teens under 15 are not recommended to work actively with heavy weights or complex exercises involving equipment. At this age, the body is still developing, so it’s essential not to overload the joints and spine.
          {"\n\n"}
          If you’re under 15, you can safely do light bodyweight workouts — stretching, cardio, core, push-ups, squats. 
          These exercises help strengthen your muscles and prepare your body for more serious training in the future.
          {"\n\n"}
          After 15, you can gradually start adding weight training, but always focus on proper technique and avoid excessive loads.
          {"\n\n"}
          The main thing is to train smart, listen to your body, and don’t chase quick results. 
          Consistency and safety are always more important.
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

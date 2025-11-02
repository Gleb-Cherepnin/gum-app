import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const questions = [
  "How to use it?",
  "Do I need to pay?",
  "Can I use it offline?",
  "Are there any age restrictions?",
  "Can I train at home?",
  "How do I change the difficulty level?",
  "How many times a week should I train?",
  "How do I set a goal?",
  "Where can I see my statistics?",
  "Why aren’t my data updating?",
  "Can I connect a fitness band?",
  "How do I change the language?",
];


const ChatGuideScreen = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Стрелка назад */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("/home/settings")}
      >
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {questions.map((q, index) => (
          <View key={index} style={{ marginBottom: 15 }}>
            <View style={styles.line} />
            <View style={styles.questionRow}>
              <Text style={styles.questionText}>{q}</Text>
              <TouchableOpacity
                onPress={() => router.push(`/home/gid-chat/question${index + 1}` as any)}

              >
                <Ionicons name="chevron-forward" size={22} color="#fff" />
              </TouchableOpacity>
            </View>
            <View style={styles.line} />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", paddingTop: 60 },
  backButton: {
    position: "absolute",
    top: 70,
    left: 10,
    zIndex: 10,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  line: { width: 320, height: 1, backgroundColor: "#fff" },
  questionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
    width: 320,
  },
  questionText: { color: "#fff", fontSize: 16 },
});

export default ChatGuideScreen;

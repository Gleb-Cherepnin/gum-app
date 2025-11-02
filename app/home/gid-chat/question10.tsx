import React from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const Question9 = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Why aren’t my data updating?</Text>
        <Text style={styles.text}>
          Sometimes data may not update immediately if you haven’t opened the app for a while or 
          your workouts were saved offline.
          {"\n\n"}
          Just open the app and wait for synchronization — your stats will update automatically.
          If you often train without internet, all data is stored locally and will update later when 
          you’re back online.
          {"\n\n"}
          Also, make sure to save your workout after finishing — otherwise the results won’t appear 
          in your stats.
          {"\n\n"}
          The app strives to work as smoothly and reliably as possible, but if something doesn’t update, 
          simply restart it. All data is stored on your device, so nothing will be lost.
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

export default Question9;

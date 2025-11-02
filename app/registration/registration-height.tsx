import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import WheelPicker from "react-native-wheely";
import { useRouter, useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const HeightSelectionScreen = () => {
  const heights = Array.from({ length: 121 }, (_, i) => (100 + i).toString());
  const router = useRouter();
  const { gender, age, weight } = useLocalSearchParams();
  const [selectedIndex, setSelectedIndex] = useState(50);

  // Загружаем сохранённый рост, если есть
  useEffect(() => {
    const loadHeight = async () => {
      try {
        const savedHeight = await AsyncStorage.getItem("height");
        if (savedHeight) {
          const index = heights.indexOf(savedHeight);
          if (index !== -1) setSelectedIndex(index);
        }
      } catch (e) {
        console.log("Error loading height:", e);
      }
    };
    loadHeight();
  }, []);

  const handleNext = async () => {
    const selectedHeight = heights[selectedIndex];
    try {
      await AsyncStorage.setItem("height", selectedHeight);
    } catch (e) {
      console.log("Error saving height:", e);
    }

    router.push({
      pathname: "/registration/registration-name",
      params: { gender, age, weight, height: selectedHeight },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>What’s your height?</Text>
        <Text style={styles.subtitle}>
          This helps us create your personalized plan
        </Text>
      </View>

      <View style={styles.pickerContainer}>
        <WheelPicker
          selectedIndex={selectedIndex}
          options={heights}
          onChange={setSelectedIndex}
          containerStyle={styles.wheelContainer}
          itemTextStyle={styles.wheelText}
          selectedIndicatorStyle={styles.wheelIndicator}
          itemHeight={60}
        />
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 20,
  },
  header: {
    marginTop: 50,
    alignItems: "center",
  },
  title: {
    fontFamily: "Lora-Bold",
    fontSize: 25,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: "Montserrat-Regular",
    fontSize: 12,
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 14,
  },
  pickerContainer: {
    flex: 1,
    justifyContent: "center",
    width: "100%",
    alignItems: "center",
  },
  wheelContainer: {
    width: "100%",
  },
  wheelText: {
    color: "#FFFFFF",
    fontSize: 42,
    textAlign: "center",
  },
  wheelIndicator: {
    backgroundColor: "transparent",
    borderTopColor: "red",
    borderBottomColor: "red",
    borderTopWidth: 2,
    borderBottomWidth: 2,
    width: "30%",
    left: "35%",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    width: "90%",
    marginBottom: 20,
    alignItems: "center",
  },
  nextButton: {
    width: 120,
    height: 50,
    backgroundColor: "#FF0000",
    borderRadius: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  nextButtonText: {
    color: "#FFFFFF",
    fontFamily: "Montserrat-Bold",
    fontSize: 17,
  },
});

export default HeightSelectionScreen;

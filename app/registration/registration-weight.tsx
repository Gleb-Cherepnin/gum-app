import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import WheelPicker from 'react-native-wheely';
import { useRouter, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const WeightSelectionScreen = () => {
  const weights = Array.from({ length: 171 }, (_, i) => (30 + i).toString());
  const router = useRouter();
  const { gender, age } = useLocalSearchParams();
  const [selectedIndex, setSelectedIndex] = useState(40);

  // Загружаем сохранённый вес, если есть
  useEffect(() => {
    const loadWeight = async () => {
      try {
        const savedWeight = await AsyncStorage.getItem("weight");
        if (savedWeight) {
          const index = weights.indexOf(savedWeight);
          if (index !== -1) setSelectedIndex(index);
        }
      } catch (e) {
        console.log("Error loading weight:", e);
      }
    };
    loadWeight();
  }, []);

  const handleNext = async () => {
    const selectedWeight = weights[selectedIndex];
    try {
      await AsyncStorage.setItem("weight", selectedWeight);
    } catch (e) {
      console.log("Error saving weight:", e);
    }

    router.push({
      pathname: "/registration/registration-height",
      params: { gender, age, weight: selectedWeight },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>What’s your weight?</Text>
        <Text style={styles.subtitle}>You can always change this later</Text>
      </View>

      <View style={styles.pickerContainer}>
        <WheelPicker
          selectedIndex={selectedIndex}
          options={weights}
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
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  header: {
    marginTop: 50,
    alignItems: 'center',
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
    justifyContent: 'center',
    width: '100%',
    alignItems: 'center',
  },
  wheelContainer: {
    width: '100%',
  },
  wheelText: {
    color: '#888',
    fontSize: 42,
  },
  wheelIndicator: {
    backgroundColor: 'transparent',
    borderTopColor: 'red',
    borderBottomColor: 'red',
    borderTopWidth: 2,
    borderBottomWidth: 2,
    width: '30%',
    left: '35%',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '90%',
    marginBottom: 20,
    alignItems: 'center',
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

export default WeightSelectionScreen;

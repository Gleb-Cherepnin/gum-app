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

const AgeSelectionScreen = () => {
  const ages = Array.from({ length: 106 }, (_, i) => (15 + i).toString());
  const router = useRouter();

  const { gender, age } = useLocalSearchParams();

  const [selectedIndex, setSelectedIndex] = useState(0);

  // Восстанавливаем выбранный возраст при возврате
  useEffect(() => {
    if (age) {
      const index = ages.indexOf(age as string);
      if (index !== -1) {
        setSelectedIndex(index);
      }
    }
  }, [age]);

  const handleNext = () => {
    const selectedAge = ages[selectedIndex];
    router.push({
      pathname: "/registration/registration-weight",
      params: { gender, age: selectedAge },
    });
  };

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>How old are you?</Text>
        <Text style={styles.subtitle}>
          This helps us create your personalized plan
        </Text>
      </View>

      <View style={styles.pickerContainer}>
        <WheelPicker
          selectedIndex={selectedIndex}
          options={ages}
          onChange={setSelectedIndex}
          containerStyle={styles.wheelContainer}
          itemTextStyle={styles.wheelText}
          selectedIndicatorStyle={styles.wheelIndicator}
          itemHeight={60}
        />
      </View>

      <View style={styles.footer}>
        {/* Только кнопка Next */}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
        >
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
    justifyContent: 'flex-end', // выравниваем Next справа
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

export default AgeSelectionScreen;

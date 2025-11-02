import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image } from "react-native";
import { useState, useEffect } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage"; // <-- добавлено

export default function RegistrationGender() {
  const router = useRouter();
  const { gender } = useLocalSearchParams();

  const [selectedGender, setSelectedGender] = useState<"male" | "female" | null>(null);

  useEffect(() => {
    if (gender === "male" || gender === "female") {
      setSelectedGender(gender);
    }
  }, [gender]);

  const handleNext = async () => {
    if (selectedGender) {
      await AsyncStorage.setItem("gender", selectedGender); // <-- сохраняем
    }

    router.push({
      pathname: "/registration/registration-age",
      params: { gender: selectedGender },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerBox}>
        <Text style={styles.title}>Tell us about yourself!</Text>
        <Text style={styles.subtitle}>
          To give you a better experience we need{"\n"}to know your gender
        </Text>
      </View>

      <View style={styles.genderBox}>
        <TouchableOpacity
          style={styles.genderCard}
          onPress={() => setSelectedGender("male")}
        >
          <Image
            source={
              selectedGender === "male"
                ? require("../../assets/male-red.png")
                : require("../../assets/male-gray.png")
            }
            style={styles.genderImage}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.genderCard}
          onPress={() => setSelectedGender("female")}
        >
          <Image
            source={
              selectedGender === "female"
                ? require("../../assets/female-red.png")
                : require("../../assets/female-gray.png")
            }
            style={styles.genderImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {selectedGender && (
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1C1C1E",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  headerBox: {
    marginTop: 80,
    width: "80%",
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
  genderBox: {
    marginTop: 140,
    alignItems: "center",
  },
  genderCard: {
    width: 170,
    height: 170,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 45,
  },
  genderImage: {
    width: 170,
    height: 170,
  },
  nextButton: {
    position: "absolute",
    bottom: 40,
    right: 20,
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

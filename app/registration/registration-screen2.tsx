import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function RegistrationScreen1() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../../assets/bg2.png")}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Контейнер с элементами */}
      <View style={styles.content}>
        <Text style={styles.title}>Build Your {"\n"}Workout Paradise</Text>

        <Text style={styles.subtitle}>Your Journey Begins Here</Text>

        {/* Полосочки */}
        <View style={styles.progressContainer}>
          <View style={styles.progressInactive} />
          <View style={styles.progressActive} />
          <View style={styles.progressInactive} />
        </View>

        {/* Кнопка */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/registration/registration-screen3")}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  content: {
    width: "100%",
    position: "absolute",
    bottom: 90, 
    alignItems: "center",
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 32,
    color: "#FFFFFF",
    fontFamily: "Lora-Bold",
    textAlign: "center",
    lineHeight: 36,
    textShadowColor: "rgba(0,0,0,0.8)", 
    textShadowRadius: 4,
  },

  subtitle: {
    fontSize: 16,
    color: "#FFFFFF",
    fontFamily: "Montserrat-Regular",
    textAlign: "center",
    marginTop: 10,
    textShadowColor: "rgba(0,0,0,0.7)",
    textShadowRadius: 3,
    fontStyle: "italic",
  },

  progressContainer: {
    flexDirection: "row",
    marginTop: 25,
    gap: 6,
  },

  progressActive: {
    width: 17,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#FFFFFF",
  },

  progressInactive: {
    width: 17,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#222222",
  },

  button: {
    width: 285,
    height: 49,
    borderRadius: 49,
    borderWidth: 2,
    borderColor: "#FF0000",
    backgroundColor: "#140702",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 35,
  },

  buttonText: {
    color: "#FF0000",
    fontSize: 17,
    fontFamily: "Montserrat-SemiBold",
  },
});

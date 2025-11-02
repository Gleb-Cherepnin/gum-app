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
        <Text style={styles.title}>Можно ли без интернета?</Text>
        <Text style={styles.text}>
        На главном экране открой раздел «План тренировок» — там можно выбрать готовые программы для новичков, продвинутых или по определённым целям (например, выносливость или сила).
        {"\n\n"}
        Если хочешь — можешь составить свой собственный план: просто выбери нужные упражнения, количество подходов и дней недели. Приложение подскажет, как правильно распределить нагрузку и отслеживать прогресс.
        {"\n\n"}
        Использование приложения полностью бесплатное. Всё сделано ради удобства и простоты — без подписок, без ограничений и без навязчивой рекламы.
        {"\n\n"}
        Приложение работает даже без интернета — ты можешь тренироваться где угодно: дома, в зале, на улице или в поездке. Все нужные данные сохраняются на устройстве, чтобы ты не зависел от сети.
        {"\n\n"}
        Я сам занимаюсь спортом уже несколько лет и перепробовал множество приложений. Большинство из них перегружены, требуют оплату или постоянное подключение к интернету. Поэтому это приложение я сделал таким, каким хотел бы видеть его сам — лёгким, понятным и полезным, чтобы тренировки были максимально доступными для всех.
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

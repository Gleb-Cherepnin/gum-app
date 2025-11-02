import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
} from "react-native";
import { useRouter, useLocalSearchParams, useSegments } from "expo-router";
import dayjs from "dayjs";
import { Ionicons } from "@expo/vector-icons";


const HomeScreen = () => {
  const router = useRouter();
  const segments = useSegments(); // массив сегментов пути
  const pathname = "/" + segments.join("/");


  // список мотивирующих фраз
const motivators = [
  "Every step forward is already a victory.",
  "You’re stronger than you think 💪",
  "Today is the best day to start.",
  "It’s never too late to become better.",
  "Small steps lead to big results.",
  "Don’t look for motivation — be it.",
  "Do it. Even if you don’t feel like it.",
  "Success is a habit, not a coincidence.",
  "Focus on the journey, not the speed.",
  "You can do more than yesterday.",
  "Do one more rep.",
  "Don’t compare — improve yourself.",
  "With every drop of sweat, you’re closer to your goal.",
  "Move. Always.",
  "Pain is temporary — pride is forever.",
  "Your progress begins with discipline.",
  "Yesterday you dreamed — today act.",
  "Train your body — strengthen your spirit.",
  "Every day is a chance to become better.",
  "Your strength is in consistency.",
  "The strong don’t give up.",
  "Defeat yourself, not others.",
  "You’ve got this.",
  "Work until it becomes easy.",
  "Don’t pity yourself — reward yourself with results.",
  "When it’s hard — you’re growing.",
  "Your energy is contagious.",
  "Training is an investment in yourself.",
  "Defeat laziness, not time.",
  "Today sweat — tomorrow results.",
  "The main thing is not to stop.",
  "Your motivation is in the mirror.",
  "Don’t give up on the last rep.",
  "Move for your best version.",
  "Small victories build big ones.",
  "You’re already better than yesterday.",
  "The body listens to the mind.",
  "Take a step — don’t look for excuses.",
  "The secret is simply not skipping.",
  "Be an example for yourself.",
  "Put in effort — gain confidence.",
  "You don’t have to be perfect — just try.",
  "A strong person is one who keeps going.",
  "Results don’t come fast, but they come.",
  "Trust the process.",
  "Each workout is a brick in your strength.",
  "Work on weaknesses — that’s growth.",
  "Take the most out of every set.",
  "Action is the best motivation.",
  "Muscles grow from persistence, not words.",
  "You build your own body.",
  "Your work today is your pride tomorrow.",
  "Start — and inspiration will come.",
  "Train until it becomes a habit.",
  "Work hard even when no one’s watching.",
  "Let your muscles burn — it’s a sign of progress.",
  "Don’t let doubt control you.",
  "Be the one who doesn’t give up.",
  "Do it for yourself.",
  "You’re capable of more than it seems.",
  "Don’t think — just do.",
  "Focus, breathe, move — and win.",
  "Better one small step than a hundred excuses.",
  "Your strength grows with every rep.",
  "Defeat your fatigue.",
  "Results take time — don’t rush.",
  "You can. Just start.",
  "Fatigue is temporary — strength is forever.",
  "Every effort matters.",
  "You won’t stop halfway.",
  "The body remembers effort, not excuses.",
  "No one will do it for you.",
  "Every drop of sweat brings you closer to your dream.",
  "Take a step — don’t think about the distance.",
  "Less talk — more action.",
  "Listen to music and fight the fatigue.",
  "Don’t wait for perfect conditions — create them.",
  "Training is not punishment — it’s freedom.",
  "Your limits are in your mind.",
  "Believe in the result, not in tiredness.",
  "You can turn your day around.",
  "Get stronger every day.",
  "Be the one who goes to the end.",
  "Respect your effort — don’t skip.",
  "Your best version is waiting for you.",
  "Strength comes from consistency.",
  "Every workout is a step toward confidence.",
  "Do today what others postpone.",
  "Your energy is endless.",
  "You’re already on your way — don’t turn back.",
  "Show what you’re capable of.",
  "Don’t be afraid to start over.",
  "Hard? That means it’s working.",
  "Strength is not only muscles, but character.",
  "Be someone you’re proud of.",
  "Get up and do it. No extra words.",
  "You’re closer to your goal than yesterday.",
  "Work for the feeling of victory.",
  "Every workout is a step toward your dream.",
  "Do it today — thank yourself tomorrow.",
  "Be an example for yourself and others.",
  "Everything is possible. The main thing is to start.",
];


  // выбираем случайную фразу при каждом заходе
  const randomMotivator = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * motivators.length);
    return motivators[randomIndex];
  }, []);

  // компонент календаря
  const CalendarComponent = () => {
    const [currentDate, setCurrentDate] = useState(dayjs());
    const startOfMonth = currentDate.startOf("month");
    const endOfMonth = currentDate.endOf("month");
    const startDay = (startOfMonth.day() + 6) % 7;
    const daysInMonth = endOfMonth.date();
    const days = [];

    for (let i = 0; i < startDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);

    const today = dayjs();

    return (
      <View style={styles.calendarContainer}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setCurrentDate(currentDate.subtract(1, "month"))}>
            <Text style={styles.arrow}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.month}>{currentDate.format("MMMM YYYY")}</Text>
          <TouchableOpacity onPress={() => setCurrentDate(currentDate.add(1, "month"))}>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.weekRow}>
          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
            <Text key={d} style={styles.weekDay}>{d}</Text>
          ))}
        </View>

        <View style={styles.daysContainer}>
          {days.map((day, index) => {
            const isToday =
              day &&
              today.date() === day &&
              today.month() === currentDate.month() &&
              today.year() === currentDate.year();
            return (
                <View key={index} style={[styles.dayBox, isToday ? styles.today : null]}>
                {day && <Text style={isToday ? styles.todayText : styles.dayText}>{day}</Text>}
                </View>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Блок мотивации */}
      <View style={styles.motivationBox}>
        <View style={styles.headerTag}>
          <Text style={styles.headerTagText}>motivation the day</Text>
        </View>
        <Text style={styles.motivationText}>{randomMotivator}</Text>
      </View>

      {/* Календарь */}
      <CalendarComponent />

        {/* Нижний блок (навигация) */}
        <View style={styles.bottomBox}>
        <TouchableOpacity onPress={() => router.push("/home/home")}>
            <Ionicons
            name="home"
            size={28}
            color={pathname === "/home/home" ? "#fff" : "#666"} // белый если текущая страница
            />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("../home/proga/program")}>
            <Ionicons
            name="add"
            size={28}
            color={pathname === "/home/program" ? "#fff" : "#666"} // белый если текущая страница
            />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/home/statistic")}>
            <Ionicons
            name="bar-chart"
            size={28}
            color={pathname === "/home/statistic" ? "#fff" : "#666"} // белый если текущая страница
            />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/home/settings")}>
            <Ionicons
            name="person"
            size={28}
            color={pathname === "/home/settings" ? "#fff" : "#666"} // белый если текущая страница
            />
        </TouchableOpacity>
        </View>


    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 80,
  },
  motivationBox: {
    width: 340,
    height: 171,
    borderRadius: 27,
    backgroundColor: "#45454A",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 40,
    position: "relative",
  },
  headerTag: {
    position: "absolute",
    top: 15,
    width: 230,
    height: 21,
    borderRadius: 10,
    backgroundColor: "#797979",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTagText: {
    color: "#FFF",
    fontSize: 12,
    letterSpacing: 6,
    fontFamily: "Montserrat-SemiBold",
  },
  motivationText: {
    color: "#FFF",
    fontSize: 18,
    textAlign: "center",
    fontFamily: "Montserrat-Regular",
    lineHeight: 24,
    marginTop: 50,
  },
  calendarContainer: {
    backgroundColor: "#1C1C1E",
    borderRadius: 16,
    padding: 16,
    width: 340,
    height: 360,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  month: {
    color: "#FFF",
    fontSize: 18,
    fontFamily: "Montserrat-SemiBold",
    textTransform: "capitalize",
  },
  arrow: {
    color: "#FFF",
    fontSize: 22,
  },
  weekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  weekDay: {
    color: "#A0A0A0",
    fontSize: 13,
    width: 30,
    textAlign: "center",
  },
  daysContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
  },
  dayBox: {
    width: 40,
    height: 40,
    margin: 2,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
  },
  today: {
    backgroundColor: "#ff0000ff",
  },
  todayText: {
    color: "#FFF",
    fontWeight: "bold",
  },
  dayText: {
    color: "#FFF",
  },

  // 🔻 нижний блок 🔻
 bottomBox: {
  width: 375,
  height: 90,
  backgroundColor: "#1a1a1a",
  flexDirection: "row",
  justifyContent: "space-around",
  alignItems: "center",
  borderTopLeftRadius: 0,
  borderTopRightRadius: 0,
  borderBottomLeftRadius: 20,
  borderBottomRightRadius: 20,
  position: "absolute",
  bottom: 0,
  alignSelf: "center",
},
bottomText: {
  color: "#fff",
  fontSize: 14,
},

});

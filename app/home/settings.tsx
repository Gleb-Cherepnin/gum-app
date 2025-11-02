import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter, usePathname } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const SettingsScreen = () => {
  const router = useRouter();
  const pathname = usePathname(); // ✅ получаем текущий путь

  const [avatar, setAvatar] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [gender, setGender] = useState("");

  useEffect(() => {
    const loadData = async () => {
      const savedAvatar = await AsyncStorage.getItem("avatar");
      const savedName = await AsyncStorage.getItem("name");
      const savedWeight = await AsyncStorage.getItem("weight");
      const savedHeight = await AsyncStorage.getItem("height");
      const savedGender = await AsyncStorage.getItem("gender");

      if (savedAvatar) setAvatar(savedAvatar);
      if (savedName) setName(savedName);
      if (savedWeight) setWeight(savedWeight);
      if (savedHeight) setHeight(savedHeight);
      if (savedGender) setGender(savedGender);
    };
    loadData();
  }, []);

  const pickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return alert("Permission denied");

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setAvatar(uri);
      await AsyncStorage.setItem("avatar", uri);
    }
  };

  const saveSettings = async () => {
    await AsyncStorage.setItem("name", name);
    await AsyncStorage.setItem("weight", weight);
    await AsyncStorage.setItem("height", height);
    await AsyncStorage.setItem("gender", gender);
    alert("Settings saved!");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ alignItems: "center", paddingTop: 50 }}>
        {/* Аватар */}
        <TouchableOpacity style={styles.avatarWrapper} onPress={pickAvatar}>
          {avatar ? (
            <Image source={{ uri: avatar }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>+</Text>
            </View>
          )}
        </TouchableOpacity>

{/* Поля */}
<View style={styles.fields}>
  <View style={styles.fieldRow}>
    <Text style={styles.fieldLabel}>Name</Text>
    <TextInput
    style={styles.fieldValue}
    placeholder="Name"
    placeholderTextColor="#FF0000"
    value={name}
    onChangeText={async (text) => {
        setName(text);
        await AsyncStorage.setItem("name", text);
    }}
    />
  </View>

  <View style={styles.fieldRow}>
    <Text style={styles.fieldLabel}>Weight (kg)</Text>
    <TextInput
      style={styles.fieldValue}
      placeholder="Weight"
      placeholderTextColor="#FF0000"
      keyboardType="numeric"
      value={weight}
      onChangeText={setWeight}
    />
  </View>

  <View style={styles.fieldRow}>
    <Text style={styles.fieldLabel}>Height (cm)</Text>
    <TextInput
      style={styles.fieldValue}
      placeholder="Height"
      placeholderTextColor="#FF0000"
      keyboardType="numeric"
      value={height}
      onChangeText={setHeight}
    />
  </View>

  <View style={styles.fieldRow}>
    <Text style={styles.fieldLabel}>Gender</Text>
    <Text style={[styles.fieldValue, { color: "#fff" }]}>{gender}</Text>
  </View>
</View>


        {/* Чат Гид блок */}
        <View style={styles.chatGuideContainer}>
          <View style={styles.line} />
          <View style={styles.chatRow}>
            <Text style={styles.chatText}>Chat Gid</Text>
            <TouchableOpacity onPress={() => router.push("/home/gid-chat/chat")}>
              <Image
                source={require("../../assets/Right.png")}
                style={styles.arrow}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.line} />
        </View>
      </ScrollView>

      {/* Нижний навбар */}
      <View style={styles.bottomBox}>
        <TouchableOpacity onPress={() => router.push("/home/home")}>
          <Ionicons
            name="home"
            size={28}
            color={pathname === "/home/home" ? "#fff" : "#666"}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("../home/proga/program")}>
          <Ionicons
            name="add"
            size={28}
            color={pathname === "/home/program" ? "#fff" : "#666"}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/home/statistic")}>
          <Ionicons
            name="bar-chart"
            size={28}
            color={pathname === "/home/statistic" ? "#fff" : "#666"}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/home/settings")}>
          <Ionicons
            name="person"
            size={28}
            color={pathname === "/home/settings" ? "#fff" : "#666"}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  avatarWrapper: { marginBottom: 70, alignItems: "center" },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: "#fff", fontSize: 40 },
  fields: { width: "80%", alignItems: "center" },
  input: {
    width: 283,
    height: 45,
    borderWidth: 1,
    borderColor: "#FF0000",
    borderRadius: 12,
    marginBottom: 40,
    paddingHorizontal: 10,
    color: "#fff",
    backgroundColor: "transparent",
  },
  chatGuideContainer: { marginTop: 60, alignItems: "center" },
  line: { width: 283, height: 1, backgroundColor: "#fff" },
  chatRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: 283, height: 60 },
  chatText: { color: "#fff", fontSize: 18, fontFamily: "Montserrat-Bold" },
  arrow: { width: 24, height: 24, resizeMode: "contain" },
  bottomBox: {
    width: 375,
    height: 90,
    backgroundColor: "#1a1a1a",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    position: "absolute",
    bottom: 0,
    alignSelf: "center",
  },
fieldRow: {
  width: 283,
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 40, // увеличен отступ между полями
  borderWidth: 1,
  borderColor: "#FF0000",
  borderRadius: 12,
  paddingHorizontal: 10,
  height: 45,
},

fieldLabel: {
  color: "#fff",
  fontSize: 16,
},
fieldValue: {
  color: "#fff",
  fontSize: 16,
  textAlign: "right",
  minWidth: 80,
},

});

export default SettingsScreen;

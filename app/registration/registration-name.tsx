import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NameSelectionScreen = () => {
  const router = useRouter();
  const { gender, age, weight, height } = useLocalSearchParams();

  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');

  // Загружаем сохранённые значения при монтировании
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedName = await AsyncStorage.getItem('name');
        const savedSurname = await AsyncStorage.getItem('surname');
        if (savedName) setName(savedName);
        if (savedSurname) setSurname(savedSurname);
      } catch (e) {
        console.log('Error loading name:', e);
      }
    };
    loadData();
  }, []);

  const handleNext = async () => {
    // Сохраняем данные в AsyncStorage
    try {
      await AsyncStorage.setItem('name', name);
      await AsyncStorage.setItem('surname', surname);
    } catch (e) {
      console.log('Error saving name:', e);
    }

    router.push({
      pathname: '/home/home',
      params: { gender, age, weight, height, name, surname },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>What’s your name?</Text>
        <Text style={styles.subtitle}>This helps us personalize your experience</Text>
      </View>

      <View style={styles.inputsWrapper}>
        <TextInput
          style={styles.input}
          placeholder="Name"
          placeholderTextColor="#FFFFFFFF"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={[styles.input, { marginTop: 50 }]}
          placeholder="Surname"
          placeholderTextColor="#FFFFFFFF"
          value={surname}
          onChangeText={setSurname}
        />

        <TouchableOpacity style={styles.letsGoButton} onPress={handleNext}>
          <Text style={styles.letsGoText}>Let's Go</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingVertical: 50,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20, 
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
  inputsWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 300, 
  },
  input: {
    width: 283,
    height: 45,
    borderWidth: 1,
    borderColor: '#FF0000',
    borderRadius: 15,
    paddingHorizontal: 10,
    color: '#FFFFFF',
    backgroundColor: 'transparent',
  },
  letsGoButton: {
    width: 285,
    height: 49,
    borderWidth: 1,
    borderColor: '#FF0000',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
    backgroundColor: 'transparent',
  },
  letsGoText: {
    color: '#FFFFFFFF',
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
  },
});

export default NameSelectionScreen;

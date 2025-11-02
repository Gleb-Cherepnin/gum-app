import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

interface ProgramItem {
  id: string;
  name: string;
  level: string;
  image: any;
}

interface WorkoutItem {
  id: string;
  name: string;
}

const STORAGE_KEY = '@user_programs_data';
const WORKOUTS_KEY_PREFIX = '@workouts_'; // each program has its own workout list

const UserProgram = () => {
  const router = useRouter();
  const { programId } = useLocalSearchParams<{ programId: string }>();
  const [program, setProgram] = useState<ProgramItem | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [workoutName, setWorkoutName] = useState('');
  const [workouts, setWorkouts] = useState<WorkoutItem[]>([]);

  // Load program info
  const loadProgram = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        const programs: ProgramItem[] = JSON.parse(jsonValue);
        const found = programs.find(p => p.id === programId);
        if (found) setProgram(found);
      }
    } catch (e) {
      console.log('Error loading program', e);
    }
  };

  // Load saved workouts
  const loadWorkouts = async () => {
    if (!programId) return;
    try {
      const jsonValue = await AsyncStorage.getItem(WORKOUTS_KEY_PREFIX + programId);
      if (jsonValue != null) {
        setWorkouts(JSON.parse(jsonValue));
      }
    } catch (e) {
      console.log('Error loading workouts', e);
    }
  };

  // Save workouts
  const saveWorkouts = async (newWorkouts: WorkoutItem[]) => {
    if (!programId) return;
    try {
      await AsyncStorage.setItem(WORKOUTS_KEY_PREFIX + programId, JSON.stringify(newWorkouts));
    } catch (e) {
      console.log('Error saving workouts', e);
    }
  };

  useEffect(() => {
    loadProgram();
    loadWorkouts();
  }, [programId]);

  // Add new workout
  const handleAddWorkout = () => {
    if (!workoutName.trim()) return;
    const newWorkout: WorkoutItem = { id: Date.now().toString(), name: workoutName.trim() };
    const updatedWorkouts = [newWorkout, ...workouts];
    setWorkouts(updatedWorkouts);
    saveWorkouts(updatedWorkouts); // save to AsyncStorage
    setWorkoutName('');
    setModalVisible(false);
  };

  if (!program) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.text}>Program not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with back arrow */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back-outline" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>{program.name}</Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Workout list */}
      <ScrollView style={styles.workoutList} contentContainerStyle={{ paddingBottom: 80 }}>
        {workouts.map(w => (
          <View key={w.id} style={styles.box}>
            <Text style={styles.boxText}>{w.name}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Add button */}
      <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>

      {/* Modal for adding new workout */}
      <Modal transparent animationType="fade" visible={modalVisible}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Workout name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter workout name"
              placeholderTextColor="#999"
              value={workoutName}
              onChangeText={setWorkoutName}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleAddWorkout}>
                <Text style={styles.addText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', paddingTop: 60, paddingHorizontal: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, justifyContent: 'space-between' },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  workoutList: { flex: 1 },
  box: {
    width: '100%',
    height: 50,
    backgroundColor: '#1C1C1E',
    borderRadius: 10,
    justifyContent: 'center',
    paddingLeft: 10,
    marginBottom: 15,
  },
  boxText: { color: '#fff', fontSize: 16 },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: 'red',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  modalView: {
    width: 300,
    backgroundColor: '#333',
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  input: {
    borderBottomWidth: 2,
    borderBottomColor: '#666',
    color: '#fff',
    paddingVertical: 5,
    fontSize: 16,
    marginBottom: 15,
  },
  modalButtons: { flexDirection: 'row', justifyContent: 'flex-end' },
  cancelText: { color: '#fff', fontSize: 16, marginRight: 20 },
  addText: { color: 'red', fontSize: 16, fontWeight: 'bold' },
  text: { color: '#fff', fontSize: 18 },
});

export default UserProgram;

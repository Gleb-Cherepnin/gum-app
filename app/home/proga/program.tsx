import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Modal,
  TextInput,
  FlatList,
  ImageSourcePropType,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

// --- TYPES ---
interface ProgramItem {
  id: string;
  name: string;
  level: string;
  image: ImageSourcePropType;
}

interface ProgramBoxProps {
  program: ProgramItem;
  onDelete?: (id: string) => void;
  onPress: (program: ProgramItem) => void;
}

interface LevelItem {
  label: string;
  value: string;
}

// --- DATA ---
const STORAGE_KEY = "@user_programs_data";

const images: ImageSourcePropType[] = [
  require("../../../assets/prog-photo.jpg"),
  require("../../../assets/prog-photo2.jpg"),
  require("../../../assets/prog-photo3.jpg"),
  require("../../../assets/prog-photo4.jpg"),
];

const levels: LevelItem[] = [
  { label: "Any level", value: "any" },
  { label: "Beginner", value: "beginner" },
  { label: "Intermediate", value: "intermediate" },
  { label: "Advanced", value: "advanced" },
];

// Empty list for user-created programs
const initialPrograms: ProgramItem[] = [];

// Predefined programs (cannot be deleted)
const readyPrograms: ProgramItem[] = [
  { id: "ready-1", name: "Prebuilt Program 1", level: "Beginner", image: images[0] },
  { id: "ready-2", name: "Prebuilt Program 2", level: "Intermediate", image: images[1] },
];

// --- COMPONENTS ---
const ProgramBox = ({ program, onDelete, onPress }: ProgramBoxProps) => {
  const handleDelete = () => {
    if (!onDelete) return;
    Alert.alert(
      "Delete program",
      `Are you sure you want to delete "${program.name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", onPress: () => onDelete(program.id), style: "destructive" },
      ]
    );
  };

  return (
    <TouchableOpacity
      style={styles.box}
      onPress={() => onPress(program)}
      onLongPress={handleDelete}
    >
      <Image source={program.image} style={styles.image} resizeMode="cover" />
      <View style={styles.programInfo}>
        <Text style={styles.programName}>{program.name}</Text>
        <Text style={styles.programLevel}>{program.level}</Text>
      </View>
    </TouchableOpacity>
  );
};

// --- MAIN COMPONENT ---
const Program = () => {
  const router = useRouter();

  const [modalVisible, setModalVisible] = useState(false);
  const [programName, setProgramName] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<LevelItem>(levels[0]);
  const [selectedImage, setSelectedImage] = useState<ImageSourcePropType>(images[0]);
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [levelDropdownVisible, setLevelDropdownVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // --- AsyncStorage ---
  const savePrograms = async (programsToSave: ProgramItem[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(programsToSave));
    } catch {
      Alert.alert("Error", "Failed to save programs.");
    }
  };

  const loadPrograms = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        setPrograms(JSON.parse(jsonValue));
      } else {
        setPrograms(initialPrograms);
        await savePrograms(initialPrograms);
      }
    } catch {
      Alert.alert("Error", "Failed to load programs.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { loadPrograms(); }, []);
  useEffect(() => { if (!isLoading) savePrograms(programs); }, [programs]);

  // --- Add/Delete ---
  const handleAddProgram = () => {
    if (!programName.trim()) {
      Alert.alert("Error", "Please enter a program name.");
      return;
    }
    const newProgram: ProgramItem = {
      id: Date.now().toString(),
      name: programName.trim(),
      level: selectedLevel.label,
      image: selectedImage,
    };
    setPrograms([newProgram, ...programs]);
    setModalVisible(false);
    setProgramName("");
    setSelectedLevel(levels[0]);
    setSelectedImage(images[0]);
  };

  const handleRemoveProgram = (id: string) => {
    setPrograms(programs.filter(p => p.id !== id));
  };

  // --- Navigation ---
  const handleProgramPress = (program: ProgramItem) => {
    if (program.id.startsWith("ready")) {
      router.push("/home/proga/readyprog/ReadyProgram");
    } else {
      router.push({
        pathname: "/home/proga/userprogram",
        params: { programId: program.id },
      });
    }
  };

  const programRows: ProgramItem[][] = [];
  for (let i = 0; i < programs.length; i += 2) {
    programRows.push(programs.slice(i, i + 2));
  }

  // --- LevelPicker ---
  const LevelPicker = () => (
    <View style={styles.levelPickerContainer}>
      <Text style={styles.levelText}>{selectedLevel.label}</Text>
      <TouchableOpacity onPress={() => setLevelDropdownVisible(!levelDropdownVisible)}>
        <Ionicons name={levelDropdownVisible ? "caret-up-outline" : "caret-down-outline"} size={20} color="#fff" />
      </TouchableOpacity>
      {levelDropdownVisible && (
        <View style={styles.levelDropdown}>
          {levels.map(item => (
            <TouchableOpacity
              key={item.value}
              style={styles.dropdownItem}
              onPress={() => { setSelectedLevel(item); setLevelDropdownVisible(false); }}
            >
              <Text style={styles.dropdownItemText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  // --- PhotoSelector ---
  const PhotoSelector = () => (
    <FlatList<ImageSourcePropType>
      data={images}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(_, index) => index.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => setSelectedImage(item)}
          style={[styles.photoOption, selectedImage === item && styles.photoOptionSelected]}
        >
          <Image source={item} style={styles.photoImage} />
        </TouchableOpacity>
      )}
    />
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Text style={{color:'#fff'}}>Loading programs...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Programs</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Prebuilt programs */}
        {readyPrograms.length > 0 && (
          <>
            <View style={styles.row}>
              {readyPrograms.map(program => (
                <ProgramBox
                  key={program.id}
                  program={program}
                  onPress={handleProgramPress}
                />
              ))}
            </View>
          </>
        )}

        {/* User programs */}
        {programs.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="barbell-outline" size={50} color="#666" />
            <Text style={styles.emptyText}>Add your first program!</Text>
          </View>
        ) : (
          programRows.map((rowPrograms, index) => (
            <View style={styles.row} key={index}>
              {rowPrograms.map(program => (
                <ProgramBox
                  key={program.id}
                  program={program}
                  onDelete={handleRemoveProgram}
                  onPress={handleProgramPress}
                />
              ))}
            </View>
          ))
        )}
      </ScrollView>

      {/* Add program modal */}
      <Modal animationType="fade" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>New Program</Text>

            <View style={styles.photoSelectArea}>
              <Text style={styles.inputLabel}>Choose a photo:</Text>
              <PhotoSelector />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Program name</Text>
              <TextInput
                style={styles.input}
                value={programName}
                onChangeText={setProgramName}
                placeholder="Enter program name"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.levelGroup}>
              <Text style={styles.levelLabel}>Level</Text>
              <LevelPicker />
            </View>

            <View style={styles.buttonGroup}>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.addButtonModal} onPress={handleAddProgram}>
                <Text style={styles.addButtonText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", paddingTop: 60 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 50,
  },
  title: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  addButton: { padding: 5 },
  content: { paddingHorizontal: 20 },
  row: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginBottom: 20,
  },
  box: {
    width: 160,
    height: 120,
    backgroundColor: "#333",
    marginRight: 30,
    borderRadius: 8,
    overflow: "hidden",
    justifyContent: 'flex-end',
    position: 'relative', 
  },
  image: { width: "100%", height: "100%", position: 'absolute' },
  programInfo: { padding: 8, backgroundColor: 'rgba(0,0,0,0.6)' },
  programName: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  programLevel: { color: "#ccc", fontSize: 12 },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
  },
  emptyText: {
    color: '#666',
    marginTop: 10,
    fontSize: 16,
    textAlign: 'center',
  },

  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)", 
  },
  modalView: {
    width: 350,
    height: 380,
    backgroundColor: "#333",
    borderRadius: 10,
    padding: 20,
    alignItems: "stretch",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },
  photoSelectArea: {
    marginBottom: 15,
  },
  photoOption: {
    width: 70,
    height: 70,
    borderRadius: 8,
    overflow: "hidden",
    marginRight: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  photoImage: {
    width: "100%",
    height: "100%",
  },
  photoOptionSelected: {
    borderColor: '#007AFF', 
  },
  inputGroup: {
    marginBottom: 15,
  },
  inputLabel: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 5,
  },
  input: {
    color: "#fff",
    fontSize: 16,
    borderBottomWidth: 2,
    borderBottomColor: "#666",
    paddingVertical: 5,
    width: '100%',
  },
  levelGroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingVertical: 5,
    borderBottomWidth: 2,
    borderBottomColor: "#666",
  },
  levelLabel: {
    color: "#fff",
    fontSize: 16,
  },
  levelPickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative', 
  },
  levelText: {
    color: "#fff",
    fontSize: 16,
    marginRight: 10,
  },
  levelDropdown: {
    position: 'absolute',
    top: 30,
    right: 0,
    backgroundColor: '#444',
    borderRadius: 5,
    zIndex: 10,
    minWidth: 150,
  },
  dropdownItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#555',
  },
  dropdownItemText: {
    color: '#fff',
    fontSize: 16,
  },
  buttonGroup: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: "auto",
  },
  cancelButtonText: {
    color: "#fff",
    fontSize: 16,
    marginRight: 20,
  },
  addButtonModal: {
    backgroundColor: "red",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
});

export default Program;

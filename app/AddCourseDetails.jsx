import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, StatusBar, Alert } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons"; // Icon import

export default function AddCourse() {
  const [title, setTitle] = useState("");
  const [instructor, setInstructor] = useState("");
  const [link, setLink] = useState("");

  const handleAddCourse = () => {
    if (title && instructor && link) {
      // Here you can handle your form submission logic like saving to a database or API.
      Alert.alert("Course Added!", `Title: ${title}\nInstructor: ${instructor}\nLink: ${link}`);
    } else {
      Alert.alert("Error", "Please fill in all fields.");
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.header}>Add New Course</Text>

      {/* Title Input */}
      <View style={styles.inputContainer}>
        <MaterialIcons name="title" size={20} color="#666" style={styles.icon} />
        <TextInput
          placeholder="Course Title"
          placeholderTextColor="#666"
          style={styles.input}
          value={title}
          onChangeText={setTitle}
        />
      </View>

      {/* Instructor Input */}
      <View style={styles.inputContainer}>
        <MaterialIcons name="person" size={20} color="#666" style={styles.icon} />
        <TextInput
          placeholder="Instructor"
          placeholderTextColor="#666"
          style={styles.input}
          value={instructor}
          onChangeText={setInstructor}
        />
      </View>

      {/* Link Input */}
      <View style={styles.inputContainer}>
        <MaterialIcons name="link" size={20} color="#666" style={styles.icon} />
        <TextInput
          placeholder="Course Link"
          placeholderTextColor="#666"
          style={styles.input}
          value={link}
          onChangeText={setLink}
        />
      </View>

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitButton} onPress={handleAddCourse}>
        <Text style={styles.submitButtonText}>Add Course</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#f1f1f1",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 8,
    padding: 10,
    alignItems: "center",
    marginBottom: 15,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  submitButton: {
    backgroundColor: "#daf542",
    paddingVertical: 12,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
  },
});

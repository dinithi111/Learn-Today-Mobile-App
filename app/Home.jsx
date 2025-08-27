import React from "react";
import { 
  View, 
  Text, 
  TextInput, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet, 
  Image 
} from "react-native";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import LinearGradient from "react-native-linear-gradient";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome Back! 🎓</Text>
        <Text style={styles.subtitle}>What do you want to learn today?</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <FontAwesome name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput 
          placeholder="Search for courses..." 
          placeholderTextColor="#888"
          style={styles.searchInput} 
        />
      </View>


      {/* Popular Courses */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Courses</Text>
        {courses.map((course, index) => (
          <TouchableOpacity key={index} style={styles.courseCard}>
            <Image style={styles.courseImage} source={require("../assets/images/image.png")} />
            <View style={styles.courseInfo}>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.courseInstructor}>{course.instructor}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}


const courses = [
  {
    title: "React Native for Beginners",
    instructor: "John Doe",
    link:"https://www.youtube.com/watch?v=FNJPr_-eaa8",
  },
  {
    title: "UI/UX Design Mastery",
    instructor: "Jane Smith",
    link:"https://www.youtube.com/watch?v=FNJPr_-eaa8",
  },
  {
    title: "Digital Marketing 101",
    instructor: "Alice Johnson",
    link:"https://www.youtube.com/watch?v=FNJPr_-eaa8",
  }
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    paddingHorizontal: 15,
  },
  header: {
    marginTop: 40,
    paddingBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
  },
  searchContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    alignItems: "center",
    marginVertical: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  section: {
    marginVertical: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  categoryCard: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    width: 100,
  },
  categoryText: {
    color: "white",
    fontSize: 14,
    marginTop: 5,
    fontWeight: "bold",
  },
  courseCard: {
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  courseImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  courseInfo: {
    marginLeft: 10,
    flex: 1,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  courseInstructor: {
    fontSize: 14,
    color: "#666",
    marginTop: 3,
  },
});


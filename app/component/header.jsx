import React from "react";
import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Link, useLocation } from "react-router-native";

export default function Header() {
  const location = useLocation();

  const getActiveStyle = (path) => {
    return location.pathname === path ? { color: "yellow" } : { color: "black" };
  };

  return (
    <View style={styles.header}>
      {/* Logo and Title */}
      <TouchableOpacity>
        <Link to={"/home"}>
          <View style={styles.navContainer}>
            <Image style={styles.logo} source={require("../../assets/images/icon1.png")} />
            <Text style={styles.navText}>Learn Today</Text>
          </View>
        </Link>
      </TouchableOpacity>

     
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  header: {
    backgroundColor: "#daf542",
    padding: 10,
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  navContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    height: 35,
    width: 35,
    marginHorizontal: 13,
  },
  navText: {
    color: "black",
    fontWeight: "bold",
    fontSize: 18,
  },
  linkContent: {
    padding: 6,
    position: "relative",
  },
  icon: {
    fontSize: 20,
    color: "black",
    marginHorizontal: 8,
  },
  notifid: {
    position: "absolute",
    height: 16,
    width: 16,
    backgroundColor: "red",
    zIndex: 1000,
    bottom: 19,
    left: 30,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  notifidText: {
    textAlign: "center",
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
});


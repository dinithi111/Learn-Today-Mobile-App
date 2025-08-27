import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Link, useLocation } from "react-router-native";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";

const PATHS = {
  HOME: "/home",
  POST: "/post",
  SINGUP: "/singup",
  LOGIN: "/",
};

 export default function Footer() {


    const location = useLocation();
  
    const getActiveStyle = (path) => {
      return location.pathname === path ? { color: "blue" } : { color: "gray" };
    };
  
    return (
      <View style={styles.footer}>
        <View style={styles.navContainer}>
          <TouchableOpacity>
            <Link to={PATHS.HOME} underlayColor="">
              <View style={styles.linkContent}>
                
                <FontAwesome name="home" style={[styles.icon, getActiveStyle(PATHS.HOME)]} />
                <Text style={[styles.navText, getActiveStyle(PATHS.HOME)]}>Home</Text>
              </View>
            </Link>
          </TouchableOpacity>
  
         
  
          <TouchableOpacity>
            <Link to={PATHS.POST} underlayColor="">
              <View style={styles.linkContent}>
                <FontAwesome name="plus" style={[styles.icon, getActiveStyle(PATHS.POST)]} />
                <Text style={[styles.navText, getActiveStyle(PATHS.POST)]}>Add</Text>
              </View>
            </Link>
          </TouchableOpacity>
  
          <TouchableOpacity>
            <Link to={PATHS.LOGIN} underlayColor="">
              <View style={styles.linkContent}>
                <MaterialIcons name="login" style={[styles.icon, getActiveStyle(PATHS.LOGIN)]} />
                <Text style={[styles.navText, getActiveStyle(PATHS.LOGIN)]}>Login</Text>
              </View>
            </Link>
          </TouchableOpacity>
  
          <TouchableOpacity>
            <Link to={PATHS.SINGUP} underlayColor="">
              <View style={styles.linkContent}>
              <MaterialIcons name="person-add" style={[styles.icon, getActiveStyle(PATHS.SINGUP)]} />
                <Text style={[styles.navText, getActiveStyle(PATHS.SINGUP)]}>Sing Up</Text>
              </View>
            </Link>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
  
  // Styles
  const styles = StyleSheet.create({
    footer: {
      backgroundColor: "#daf542",
      padding: 10,
      justifyContent: "center",
      alignItems: "center",
      position: "absolute",
      bottom: 0,
      width: "100%",
      borderTopWidth: 1,
      borderTopColor: "#ccc",
    },
    navContainer: {
      flexDirection: "row",
      justifyContent: "space-around",
      width: "100%",
    },
    icon: {
      fontSize: 20,
    },
    linkContent: {
      flex: 1,
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
    },
    navText: {
      fontSize: 12,
    },
    notifid: {
      position: "absolute",
      height: 16,
      width: 16,
      backgroundColor: "red",
      zIndex: 1000,
      bottom: 24,
      left: 20,
      borderRadius: 50,
      justifyContent: "center",
      alignItems: "center",
    },
    notifidText: {
      textAlign: "center",
      color: "white",
      fontSize: 10,
      fontWeight: "bold",
    },
  });
  

  
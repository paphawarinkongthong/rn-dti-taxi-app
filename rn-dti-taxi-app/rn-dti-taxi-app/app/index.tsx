import { router } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/taxi");
    }, 3000);

    return () => clearTimeout(timer);
  });

  return (
    <View style={styles.container}>
      <View style={styles.box}>
      <Image
        source={require("../assets/images/taxi.png")}
        style={{ width: 150, height: 150 }}
      />
      <Text style={{ 
        color: "black",
        marginTop: 20,
        fontFamily: "Kanit_700Bold",
        fontSize: 40}}>TAXI METER</Text>
      <Text style={{ 
        color: "#21a525",
        marginTop: 20,
        fontFamily: "Kanit_700Bold",
        fontSize: 20}}>Thai Fair Calculator</Text>
      <ActivityIndicator
        size="large"
        color="#21a525"
        style={{ marginTop: 20 }}
      />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: '95%',              
    aspectRatio: 1,         
    backgroundColor: '#ffe76d',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e0cd1d",
  },
});
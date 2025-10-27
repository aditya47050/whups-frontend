import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, ImageBackground, StyleSheet, Text, View } from "react-native";
import { Checkbox } from "react-native-paper";
import GradientButton from "./components/GradientButton";

export default function IndexScreen() {
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [confirmAge, setConfirmAge] = useState(false);
  const router = useRouter();

  const canContinue = agreeTerms && confirmAge;

  return (
    <LinearGradient colors={["#030060", "#000000"]} style={styles.container}>
      {/* Logo Section */}
      <View style={styles.logoContainer}>
        <ImageBackground
          source={require("../assets/images/background.gif")}
          style={styles.gifBackground}
          resizeMode="cover"
        >
          <Image
            source={require("../assets/images/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </ImageBackground>
      </View>

      {/* Checkboxes */}
      <View style={styles.checkboxContainer}>
        <View style={styles.checkboxRow}>
          <Checkbox
            status={agreeTerms ? "checked" : "unchecked"}
            onPress={() => setAgreeTerms(!agreeTerms)}
            color="#1B78FF"
            uncheckedColor="#FFFFFF"
          />
          <Text style={styles.checkboxText}>
            I have read and agree to <Text style={styles.bold}>Whuups Terms of Use.</Text>
          </Text>
        </View>

        <View style={styles.checkboxRow}>
          <Checkbox
            status={confirmAge ? "checked" : "unchecked"}
            onPress={() => setConfirmAge(!confirmAge)}
            color="#1B78FF"
            uncheckedColor="#FFFFFF"
          />
          <Text style={styles.checkboxText}>
            I confirm that I am at least 12 years old.
          </Text>
        </View>
      </View>

      {/* Gradient Button */}
      <GradientButton
        title="Continue"
         onPress={() => router.push("/components/LoginScreen")} // ✅ Navigate
        disabled={!canContinue}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  gifBackground: {
    width: 270,
    height: 300,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    overflow: "hidden",
  },
  logo: {
    width: 180,
    height: 110,
    marginTop: 90,
  },
  checkboxContainer: {
    width: "100%",
    marginBottom: 30,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  checkboxText: {
    flex: 1,
    color: "#FFFFFF",
    marginLeft: 8,
    fontSize: 14,
  },
  bold: {
    fontWeight: "600",
  },
});

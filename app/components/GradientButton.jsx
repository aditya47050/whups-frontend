// GradientButton.js
import { LinearGradient } from "expo-linear-gradient";
import { Dimensions, StyleSheet, Text, TouchableOpacity } from "react-native";

const screenWidth = Dimensions.get("window").width;

export default function GradientButton({
  title,
  onPress,
  disabled = false,
  buttonWidth = screenWidth - 60,
  color, // <-- add this
}) {
  return (
    <TouchableOpacity disabled={disabled} onPress={onPress} activeOpacity={0.8}>
      <LinearGradient
        colors={color || ["#02FFFF", "#0022FF", "#02FFFF"]} // use dynamic color
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.buttonBorder,
          { width: buttonWidth },
          disabled && styles.buttonBorderDisabled,
        ]}
      >
        <LinearGradient
          colors={color || ["#02FFFF", "#0022FF"]} // inner gradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.buttonInner}
        >
          <Text style={styles.buttonText}>{title}</Text>
        </LinearGradient>
      </LinearGradient>
    </TouchableOpacity>
  );
}


const styles = StyleSheet.create({
  buttonBorder: {
    padding: 2,
    borderRadius: 12,
  },
  buttonBorderDisabled: {
    opacity: 0.5,
  },
  buttonInner: {
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});

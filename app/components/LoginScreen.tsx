import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import GradientButton from "./GradientButton";
import { useLoginWithOAuth } from "@privy-io/expo";
import { useLogin } from "@privy-io/expo/ui"; // Privy UI hook
import { LoginWithOAuthInput } from "@privy-io/expo";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [privyError, setPrivyError] = useState("");
  const canContinue = email.trim().length > 0;
  const router = useRouter();

  // Privy OAuth hook
  const oauth = useLoginWithOAuth({
    onError: (err) => console.log(err),
  });

  // Privy UI login hook
  const { login: loginWithPrivyUI } = useLogin();

  const handleContinue = () => {
    if (canContinue) setShowPasswordModal(true);
  };

  return (
    <LinearGradient colors={["#030060", "#000000"]} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/(auth)/RegisterScreen")}>
          <Text style={styles.registerText}>Register</Text>
        </TouchableOpacity>
      </View>

      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Email Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Enter your email"
          placeholderTextColor="#000"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* Continue Button */}
      <GradientButton
        title="Continue"
        onPress={handleContinue}
        disabled={!canContinue}
      />

      {/* Privy UI Login Button (simple, below Continue) */}
      <View style={{ width: "100%", marginTop: 15 }}>
        <GradientButton
          title="Login with Privy UI"
          onPress={() => {
            loginWithPrivyUI({ loginMethods: ["email"] })
              .then((session) => {
                console.log("User logged in via Privy UI", session.user);
                router.push("/(auth)/ProfileScreen");
              })
              .catch((err) => setPrivyError(JSON.stringify(err.error)));
          }}
        />
        {privyError ? (
          <Text style={{ color: "red", marginTop: 5 }}>{privyError}</Text>
        ) : null}
      </View>

      {/* Or separator */}
      <View style={styles.orContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>or</Text>
        <View style={styles.line} />
      </View>

      {/* Social Buttons */}
      <View style={styles.socialContainer}>
        {/* Google */}
        <TouchableOpacity
          style={styles.socialButton}
          onPress={() =>
            oauth.login({ provider: "google" } as LoginWithOAuthInput)
          }
          disabled={oauth.state.status === "loading"}
        >
          <Image
            source={require("../../assets/images/google.png")}
            style={styles.socialLogo}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Apple */}
        <TouchableOpacity
          style={styles.socialButton}
          onPress={() =>
            oauth.login({ provider: "apple" } as LoginWithOAuthInput)
          }
          disabled={oauth.state.status === "loading"}
        >
          <Image
            source={require("../../assets/images/apple.png")}
            style={styles.socialLogo}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Wallet */}
        <TouchableOpacity
          style={styles.socialButton}
          onPress={() => router.push("/(auth)/WalletLoginScreen")}
        >
          <Image
            source={require("../../assets/images/wallet.png")}
            style={styles.socialLogo}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* OAuth error */}
      {oauth.state.error && (
        <Text style={{ color: "red", marginTop: 10 }}>
          {JSON.stringify(oauth.state.error.message)}
        </Text>
      )}

      {/* Terms */}
      <Text style={styles.termsText}>
        By continuing, you agree to our{" "}
        <Text style={styles.bold}>Terms of Use</Text> &{" "}
        <Text style={styles.bold}>Privacy Policy</Text>
      </Text>

      {/* Password Modal */}
      <Modal
        transparent
        visible={showPasswordModal}
        animationType="slide"
        onRequestClose={() => setShowPasswordModal(false)}
      >
        <Pressable
          style={styles.backdrop}
          onPress={() => setShowPasswordModal(false)}
        >
          <View />
        </Pressable>

        <View style={styles.bottomSheet}>
          <View style={styles.sheetHandle} />

          <Text style={styles.modalTitle}>Enter Password</Text>

          <TextInput
            style={styles.modalInput}
            placeholder="Enter your password"
            placeholderTextColor="#666"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity>
            <Text style={styles.forgotPassword}>Forgot password?</Text>
          </TouchableOpacity>

          <GradientButton
            title="Login"
            onPress={() => router.push("/(auth)/ProfileScreen")}
            disabled={password.trim().length === 0}
            color={["#030060", "#000000"]}
          />

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => setShowPasswordModal(false)}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </LinearGradient>
  );
}

// --- Styles remain the same ---
const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 30, alignItems: "center", justifyContent: "flex-start", paddingTop: 60 },
  header: { width: "100%", flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 200, marginRight: 20 },
  registerText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  logoContainer: { marginBottom: 50, alignItems: "center" },
  logo: { width: 180, height: 110 },
  inputContainer: { width: "100%", marginBottom: 20, marginTop: 20 },
  textInput: { width: "100%", backgroundColor: "#f7f2f2ff", color: "#000", paddingVertical: 12, paddingHorizontal: 15, borderRadius: 12, fontSize: 16 },
  orContainer: { flexDirection: "row", alignItems: "center", marginVertical: 20, width: "100%" },
  line: { flex: 1, height: 1, backgroundColor: "#555555" },
  orText: { marginHorizontal: 10, color: "#FFFFFF", fontSize: 14 },
  socialContainer: { flexDirection: "row", justifyContent: "space-between", width: "100%", marginBottom: 20 },
  socialButton: { width: 60, height: 60, borderRadius: 12, backgroundColor: "#e8dfdfff", alignItems: "center", justifyContent: "center" },
  socialLogo: { width: 30, height: 30 },
  termsText: { color: "#FFFFFF", fontSize: 12, textAlign: "center", paddingHorizontal: 10 },
  bold: { fontWeight: "600", color: "#FFFFFF" },
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)" },
  bottomSheet: { backgroundColor: "#fff", borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingHorizontal: 25, paddingTop: 20, paddingBottom: 30 },
  sheetHandle: { width: 40, height: 5, borderRadius: 3, backgroundColor: "#ccc", alignSelf: "center", marginBottom: 12 },
  modalTitle: { fontSize: 18, fontWeight: "600", color: "#000", marginBottom: 15, textAlign: "left", marginLeft: 10 },
  modalInput: { width: "100%", backgroundColor: "#f5f5f5", color: "#000", paddingVertical: 12, paddingHorizontal: 15, borderRadius: 10, fontSize: 16, marginBottom: 12 },
  forgotPassword: { alignSelf: "flex-end", color: "#007BFF", fontSize: 14, marginBottom: 20 },
  cancelButton: { marginTop: 10, alignSelf: "center" },
  cancelText: { color: "#999", fontSize: 14 },
});

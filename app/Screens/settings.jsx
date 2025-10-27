import { Entypo, Feather, FontAwesome5, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SettingsScreen() {
  const router = useRouter();
  const settingsItems = [
    { name: "Privacy Settings", icon: <Ionicons name="lock-closed-outline" size={22} color="#fff" /> },
    { name: "Wallpaper Settings", icon: <MaterialIcons name="wallpaper" size={22} color="#fff" /> },
    { name: "Chats Settings", icon: <Ionicons name="chatbox-ellipses-outline" size={22} color="#fff" /> },
    { name: "Whuups Web", icon: <FontAwesome5 name="desktop" size={22} color="#fff" /> },
    { name: "Business Page", icon: <Entypo name="briefcase" size={22} color="#fff" /> },
    { name: "Whuups Leaderboard", icon: <Ionicons name="trophy-outline" size={22} color="#fff" /> },
    { name: "Rewards", icon: <Ionicons name="gift-outline" size={22} color="#fff" /> },
    { name: "Feedback", icon: <Ionicons name="chatbubble-ellipses-outline" size={22} color="#fff" /> },
    { name: "Invite Friend", icon: <Ionicons name="person-add-outline" size={22} color="#fff" /> },
    { name: "Delete Account", icon: <Ionicons name="trash-outline" size={22} color="#fff" /> },
    { name: "Logout", icon: <Feather name="log-out" size={22} color="#fff" /> },
  ];

  return (
    <LinearGradient colors={["#030060", "#000000"]} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 50 }}>
        {settingsItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.item}
            onPress={() => {
              if (item.name === "Whuups Leaderboard") {
                router.push("/Screens/Leaderboard");
              }
              if (item.name === "Logout") {
                router.push('/components/LoginScreen');
              }

            
            }}
          >
            <View style={styles.iconContainer}>{item.icon}</View>
            <Text style={styles.itemText}>{item.name}</Text>
  <TouchableOpacity onPress={() => router.back()}>
    <Ionicons name="chevron-forward" size={20} color="#fff" />
  </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: "rgba(255,255,255,0.2)",
  },
  iconContainer: {
    width: 35,
    alignItems: "center",
    marginRight: 15,
  },
  itemText: {
    color: "#fff",
    fontSize: 16,
    flex: 1,
  },
});
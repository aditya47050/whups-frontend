// viewLeaders.jsx
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useRouter } from "expo-router";


const ViewLeaders = () => {
  const [activeTab, setActiveTab] = useState("Global");
  const router = useRouter();

  const tabs = ["Global", "Friends", "Weekly"];

  const leaderboard = [
    {
      id: 4,
      name: "@Emmy",
      title: "Legend",
      points: "150,000",
      image: require("../../assets/images/profile.jpg"),
    },
    {
      id: 5,
      name: "@Emmy",
      title: "Legend",
      points: "150,000",
      image: require("../../assets/images/profile2.jpg"),
    },
    {
      id: 6,
      name: "@Emmy",
      title: "Legend",
      points: "150,000",
      image: require("../../assets/images/profile.jpg"),
    },
    {
      id: 7,
      name: "@Emmy",
      title: "Legend",
      points: "150,000",
      image: require("../../assets/images/profile.jpg"),
    },
    {
      id: 8,
      name: "@Emmy",
      title: "Legend",
      points: "150,000",
      image: require("../../assets/images/profile.jpg"),
    },
    {
      id: 9,
      name: "@Emmy",
      title: "Legend",
      points: "150,000",
      image: require("../../assets/images/profile.jpg"),
    },
  ];

  return (
    <LinearGradient colors={["#000428", "#004e92"]} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={()=>router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <View style={styles.titleRow}>
          <Image
            source={require("../../assets/images/trophy.png")}
            style={styles.trophyIcon}
          />
          <View>
            <Text style={styles.title}>WHUUPS</Text>
            <Text style={styles.subtitle}>LEADERBOARD</Text>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Top 3 */}
      <View style={styles.topThree}>
        <View style={styles.topCard}>
          <Text style={styles.rank}>2</Text>
          <Image
            source={require("../../assets/images/profile2.jpg")}
            style={styles.avatar}
          />
          <Text style={styles.username}>@Olivia</Text>
          <LinearGradient colors={["#ff5f6d", "#ffc371"]} style={styles.rankTag}>
            <Text style={styles.rankText}>Mythic</Text>
          </LinearGradient>
          <Text style={styles.points}>2,500,000 $WHU</Text>
        </View>

        <View style={[styles.topCard, styles.centerCard]}>
          <View style={styles.centerAvatarContainer}>
            <Image
              source={require("../../assets/images/profile.jpg")}
              style={[styles.avatar, { borderWidth: 3, borderColor: "#fff" }]}
            />
            <Text style={styles.crown}>👑</Text>
          </View>
          <Text style={[styles.username, styles.centerUsername]}>@Allen</Text>
          <LinearGradient colors={["#667eea", "#764ba2"]} style={styles.rankTag}>
            <Text style={styles.rankText}>Omega</Text>
          </LinearGradient>
          <Text style={styles.points}>10,000,000 $WHU</Text>
        </View>

        <View style={styles.topCard}>
          <Text style={styles.rank}>3</Text>
          <Image
            source={require("../../assets/images/profile2.jpg")}
            style={styles.avatar}
          />
          <Text style={styles.username}>@Henry</Text>
          <LinearGradient colors={["#f7971e", "#ffd200"]} style={styles.rankTag}>
            <Text style={styles.rankText}>All-Star</Text>
          </LinearGradient>
          <Text style={styles.points}>2,000,000 $WHU</Text>
        </View>
      </View>

      {/* Leaderboard List */}
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        {leaderboard.map((item) => (
          <View key={item.id} style={styles.row}>
            <Text style={styles.rankNum}>{item.id}</Text>
            <Image source={item.image} style={styles.rowAvatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowName}>{item.name} 👑</Text>
              <Text style={styles.rowTitle}>{item.title}</Text>
            </View>
            <LinearGradient
              colors={["#f7971e", "#ffd200"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.progress}
            />
            <Text style={styles.rowPoints}>{item.points} $WHU</Text>
          </View>
        ))}

        {/* You */}
        <LinearGradient
          colors={["#0f0c29", "#302b63", "#24243e"]}
          style={styles.youCard}
        >
          <Text style={styles.rankNum}>66</Text>
          <Image
            source={require("../../assets/images/profile2.jpg")}
            style={styles.rowAvatar}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.youName}>You</Text>
            <Text style={styles.rowName}>@David ⭐</Text>
            <Text style={styles.rowTitle}>Pro</Text>
          </View>
          <LinearGradient colors={["#f7971e", "#ffd200"]} style={styles.progress} />
          <Text style={styles.rowPoints}>8,900 $WHU</Text>
        </LinearGradient>
      </ScrollView>

      {/* Bottom Button */}
      <TouchableOpacity style={styles.bottomBtn}>
        <Ionicons name="rocket-outline" size={18} color="#fff" />
        <Text style={styles.bottomBtnText}>Level up</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default ViewLeaders;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: "center",
    marginBottom: 15,
  },
  backButton: {
    position: "absolute",
    left: 0,
    top: 5,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  trophyIcon: {
    width: 40,
    height: 50,
  },
  title: {
    color: "#00eaff",
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#7df9ff",
    fontSize: 16,
    letterSpacing: 2,
  },
  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 20,
    padding: 5,
  },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: "rgba(0,255,255,0.2)",
  },
  tabText: {
    color: "#ccc",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#00eaff",
  },
  topThree: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 15,
  },
  topCard: {
    alignItems: "center",
    flex: 1,
  },
  centerCard: {
    marginHorizontal: 10,
  },
  centerAvatarContainer: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  crown: {
    position: "absolute",
    top: -25,
    fontSize: 26,
  },
  centerUsername: {
    marginTop: 6,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginVertical: 6,
  },
  rank: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  username: {
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
  },
  rankTag: {
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginVertical: 4,
  },
  rankText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  points: {
    color: "#aaa",
    fontSize: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 12,
    padding: 10,
    marginVertical: 4,
  },
  rankNum: {
    color: "#fff",
    width: 25,
    textAlign: "center",
  },
  rowAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginHorizontal: 8,
  },
  rowName: {
    color: "#fff",
    fontWeight: "600",
  },
  rowTitle: {
    color: "#00eaff",
    fontSize: 12,
  },
  progress: {
    width: 60,
    height: 8,
    borderRadius: 5,
    marginRight: 10,
  },
  rowPoints: {
    color: "#fff",
    fontSize: 12,
  },
  youCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 10,
    marginVertical: 6,
  },
  youName: {
    color: "#00eaff",
    fontWeight: "bold",
  },
  bottomBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,255,255,0.1)",
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 10,
  },
  bottomBtnText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 6,
  },
});

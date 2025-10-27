// app/tabs/index.jsx
import { Feather, Ionicons } from "@expo/vector-icons";
import { Video } from 'expo-av';
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Dimensions,
    FlatList,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";


const screenWidth = Dimensions.get("window").width;

export default function ProfileScreen() {
    const router = useRouter();
  const [activeTab, setActiveTab] = useState("Talks");

  const user = {
    name: "John Doe",
    phone: "+33 76489979",
    email: "johndoe@gmail.com",
    image: require("../../assets/images/profile.jpg"),
    friends: 245,
  };

  const interests = [
    { name: "Cycling", icon: require("../../assets/images/cycling.png") },
    { name: "Swimming", icon: require("../../assets/images/swimming.png") },
    { name: "Boxing", icon: require("../../assets/images/boxing.png") },
    { name: "Yoga", icon: require("../../assets/images/yoga.png") },
    { name: "Volleyball", icon: require("../../assets/images/volleyball.png") },
  ];

  const posts = [
    {
      id: 1,
      name: "Olivia Grace",
      time: "1 min ago",
      text: "🏏 Where tomorrow’s cricket legends take their first swing! Join the league that empowers young talent to shine on the biggest stage.",
      hashtags:
        "#FutureStarsCricket #NextGenChampions #PlayBold #DreamBig #YoungTalent",
      image: require("../../assets/images/swimming.png"),
      likes: 0,
      comments: 0,
    },
    {
      id: 2,
      name: "Olivia Grace",
      time: "1 min ago",
      text: "💦 Dive into excellence! Swimming builds strength, focus, and the spirit of never giving up. Every stroke takes you closer to victory and beyond your limits.",
      hashtags:
        "#SwimStrong #DiveDeep #ChasingGold #WaterWarriors #SwimLife #VictorySplash #TrainHard #GoBeyond",
      image: require("../../assets/images/swimming.png"),
      likes: 0,
      comments: 0,
    },
  ];

  // Mock videos for Flips tab
  const reels = [
    { id: 1, video: require("../../assets/videos/video1.mp4") },
    { id: 2, video: require("../../assets/videos/video2.mp4") },
    { id: 3, video: require("../../assets/videos/video1.mp4") },
    { id: 4, video: require("../../assets/videos/video2.mp4") },
    { id: 5, video: require("../../assets/videos/video1.mp4") },
    { id: 6, video: require("../../assets/videos/video2.mp4") },
    { id: 7, video: require("../../assets/videos/video1.mp4") },
    { id: 8, video: require("../../assets/videos/video2.mp4") },
  ];

  const renderReelItem = ({ item }) => {
    const itemSize = (screenWidth - 70) / 3; // 3 columns with padding
    return (
      <View style={{ width: itemSize, height: itemSize+100, margin: 3, borderRadius:0, overflow: "hidden" }}>
        <Video
          source={item.video}
          style={{ width: "100%", height: "100%" }}
          resizeMode="cover"
          repeat
          muted
        />
      </View>
    );
  };

  return (
    <LinearGradient colors={["#030060", "#000000"]} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity onPress={() => router.push("/Screens/settings")}>
            <Ionicons name="settings-sharp" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileRow}>
            <Image source={user.image} style={styles.profileImage} />
            <View style={{ flex: 1 }}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userPhone}>{user.phone}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
            </View>
          </View>

          <View style={styles.profileButtons}>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.buttonText}>Edit Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.friendsButton}>
              <Text style={styles.buttonText}>{user.friends} Friends</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Interests */}
        <View style={styles.interestsCard}>
          <Text style={styles.sectionTitle}>Interests</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {interests.map((item, index) => (
              <View key={index} style={styles.interestItem}>
                <Image source={item.icon} style={styles.interestIcon} />
                <Text style={styles.interestText}>{item.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity onPress={() => setActiveTab("Talks")}>
            <Text style={[styles.tabText, activeTab === "Talks" && styles.activeTab]}>
              Talks
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setActiveTab("Flips")}>
            <Text style={[styles.tabText, activeTab === "Flips" && styles.activeTab]}>
              Flips
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        {activeTab === "Talks" ? (
          posts.map((post) => (
            <View key={post.id} style={styles.postCard}>
              {/* Post Header */}
              <View style={styles.postHeader}>
                <Image
                  source={require("../../assets/images/profile2.jpg")}
                  style={styles.postAvatar}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.postName}>{post.name}</Text>
                  <Text style={styles.postTime}>{post.time}</Text>
                </View>
                <Feather name="more-horizontal" size={18} color="#fff" />
              </View>

              {/* Post Text */}
              <Text style={styles.postText}>{post.text}</Text>
              <Text style={styles.postHashtags}>{post.hashtags}</Text>

              {/* Post Image */}
              <Image source={post.image} style={styles.postImage} />

              {/* Post Actions */}
              <View style={styles.postActions}>
                <View style={styles.actionRow}>
                  <Ionicons name="heart-outline" size={18} color="#fff" />
                  <Text style={styles.actionText}>{post.likes}</Text>
                </View>
                <View style={styles.actionRow}>
                  <Ionicons name="chatbubble-outline" size={18} color="#fff" />
                  <Text style={styles.actionText}>{post.comments}</Text>
                </View>
              </View>
            </View>
          ))
        ) : (
          <FlatList
            data={reels}
            renderItem={renderReelItem}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            scrollEnabled={false} // grid inside scrollview
            contentContainerStyle={{ marginBottom: 100 }}
          />
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
  profileCard: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 15,
    marginBottom: 20,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 12,
  },
  userName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  userPhone: {
    color: "#ccc",
    fontSize: 13,
  },
  userEmail: {
    color: "#ccc",
    fontSize: 13,
  },
  profileButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  editButton: {
    flex: 1,
    backgroundColor: "#030060",
    borderRadius: 10,
    paddingVertical: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#3a3aff",
  },
  friendsButton: {
    flex: 1,
    backgroundColor: "#030060",
    borderRadius: 10,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#3a3aff",
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "500",
  },
  interestsCard: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  interestItem: {
    alignItems: "center",
    marginRight: 15,
  },
  interestIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 5,
  },
  interestText: {
    color: "#fff",
    fontSize: 12,
  },
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
  },
  tabText: {
    color: "#888",
    fontSize: 15,
    fontWeight: "500",
  },
  activeTab: {
    color: "#fff",
    borderBottomWidth: 2,
    borderBottomColor: "#fff",
    paddingBottom: 4,
  },
  postCard: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 15,
    marginBottom: 20,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  postName: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  postTime: {
    color: "#aaa",
    fontSize: 12,
  },
  postText: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 5,
  },
  postHashtags: {
    color: "#00aaff",
    fontSize: 13,
    marginBottom: 8,
  },
  postImage: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },
  postActions: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: 20,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  actionText: {
    color: "#fff",
    fontSize: 13,
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 25,
    backgroundColor: "#3a3aff",
    width: 55,
    height: 55,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
});

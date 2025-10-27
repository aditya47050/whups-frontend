import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

export default function LeaderScreen() {
  const router = useRouter();

  return (
    <LinearGradient colors={["#030060", "#000000"]} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.headerIcons}>
          <Ionicons name="share-outline" size={22} color="#fff" style={{ marginRight: 15 }} />
          <Ionicons name="settings-outline" size={22} color="#fff" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <Image
            source={require("../../assets/images/profile.jpg")} // replace with your own avatar
            style={styles.profileImage}
          />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text style={styles.profileName}>John Doe</Text>
              <Ionicons name="checkmark-circle" size={18} color="#00CFFF" style={{ marginLeft: 6 }} />
            </View>
            <Image source={require("../../assets/images/loading.png")} style={styles.loading}/>
            <Text style={styles.profileSub}>Semi Pro</Text>
            <Text style={styles.profileDetails}>0#6798......45dfg</Text>
            <Text style={styles.profileDetails}>+33 7648979</Text>
          </View>
        </View>

        {/* Total Balance */}
        <Text style={styles.balanceLabel}>Total Available Balance</Text>
        <Text style={styles.balanceAmount}>$0</Text>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: "#F5B041" }]}>
            <Text style={styles.actionText}>$ Buy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: "#27AE60" }]}>
            <Text style={styles.actionText}>$ Cash out</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: "#BB2CD9" }]}>
            <Text style={styles.actionText}>✈ Send</Text>
          </TouchableOpacity>
        </View>

        {/* Creator Coin Card */}
        <View style={styles.creatorCard}>
          <View>
            <Text style={styles.creatorTitle}>Creator coin</Text>
            <Text style={styles.creatorSub}>256,777.876</Text>
          </View>
          <TouchableOpacity style={styles.claimButton}>
            <LinearGradient
              colors={["#00CFFF", "#0066FF"]}
              style={styles.claimGradient}
            >
              <Text style={styles.claimText}>Claim</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Balances Chart */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Balances</Text>
            <Text style={styles.chartHoldings}>Holdings</Text>
          </View>
          <Text style={styles.subLabel}>Available Balance</Text>
          <Text style={styles.subText}>These contribute to your total available balance</Text>
          <View style={styles.balanceRow}>
            <Text style={styles.tokenName}>$WHU</Text>
            <Text style={styles.tokenValue}>0</Text>
          </View>

          <LineChart
            data={{
              labels: [],
              datasets: [{ data: [0, 10, 4, 12, 8, 15, 10] }],
            }}
            width={screenWidth - 60}
            height={160}
            withDots={false}
            withVerticalLabels={false}
            withHorizontalLabels={false}
            chartConfig={{
              backgroundGradientFrom: "#0D0133",
              backgroundGradientTo: "#000000",
              color: () => `#00CFFF`,
              strokeWidth: 2,
            }}
            style={{ marginVertical: 10, borderRadius: 10 }}
          />
        </View>

        {/* View Leaderboard Button */}
        <TouchableOpacity style={styles.leaderboardButton} onPress={() => router.push("/Screens/TopLeader")}>
          <LinearGradient colors={["#00CFFF", "#0044FF"]} style={styles.leaderboardGradient}>
            <Text style={styles.leaderboardText}>View Leaderboard →</Text>
          </LinearGradient>
        </TouchableOpacity>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileCard: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#00CFFF",
    marginBottom: 20,
  },
  profileImage: {
    width: 65,
    height: 65,
    borderRadius: 50,
  },
  profileName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  profileSub: {
    color: "#00CFFF",
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 2,
    marginTop: 4
  },
  profileDetails: {
    color: "#ccc",
    fontSize: 12,
  },
  balanceLabel: {
    color: "#fff",
    textAlign: "center",
    fontSize: 15,
  },
  balanceAmount: {
    color: "#fff",
    textAlign: "center",
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 8,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  actionText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  creatorCard: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 15,
    padding: 15,
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#00CFFF",
    marginBottom: 20,
  },
  creatorTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  creatorSub: {
    color: "#fff",
    fontSize: 14,
    marginTop: 5,
  },
  claimButton: {
    borderRadius: 10,
    overflow: "hidden",
  },
  claimGradient: {
    paddingHorizontal: 25,
    paddingVertical: 8,
    borderRadius: 10,
  },
  claimText: {
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
  },
  chartCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: "#00CFFF",
    marginBottom: 20,
  },
  chartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  chartTitle: {
    color: "#00CFFF",
    fontWeight: "600",
    fontSize: 15,
  },
  chartHoldings: {
    color: "#fff",
    fontWeight: "500",
    fontSize: 14,
  },
  subLabel: {
    color: "#fff",
    fontSize: 14,
  },
  subText: {
    color: "#ccc",
    fontSize: 12,
    marginBottom: 10,
  },
  balanceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  tokenName: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
  },
  tokenValue: {
    color: "#fff",
    fontSize: 15,
  },
  leaderboardButton: {
    alignItems: "center",
    marginBottom: 40,
  },
  leaderboardGradient: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  leaderboardText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  loading:{
    width: "40%",
    height: 8,
    borderRadius: 10,
    marginTop: 6,
  }
});

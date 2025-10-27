import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import GradientButton from "../components/GradientButton";

export default function ProfileSettingScreen() {
  const [profileImage, setProfileImage] = useState(null);
  const [name, setName] = useState("Naman Dutta");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("naman.dutta@gmail.com");
  const [about, setAbout] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [age, setAge] = useState("");
  const [language, setLanguage] = useState("");
  const [sports, setSports] = useState([]);
  const [selectedSport, setSelectedSport] = useState("");

  const availableLanguages = [
    "English",
    "Hindi",
    "Marathi",
    "Gujarati",
    "Tamil",
    "Telugu",
  ];

  const availableSports = [
    "Volleyball",
    "Tennis",
    "Football",
    "Cricket",
    "Badminton",
    "Basketball",
  ];

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const calculateAge = (date) => {
    const today = new Date();
    const birthDate = new Date(date);
    let years = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) years--;
    setAge(years.toString());
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDob(selectedDate);
      calculateAge(selectedDate);
    }
  };

  const handleAddSport = (sport) => {
    if (sport && !sports.includes(sport)) {
      setSports([...sports, sport]);
    }
  };

  const handleRemoveSport = (sport) => {
    setSports(sports.filter((s) => s !== sport));
  };

  return (
    <LinearGradient colors={["#030060", "#000000"]} style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile Setting</Text>
          <View style={{ width: 28 }} />
        </View>

        {/* Profile Image */}
        <View style={styles.avatarContainer}>
          <TouchableOpacity onPress={pickImage}>
            <Image
              source={
                profileImage
                  ? { uri: profileImage }
                  : require("../../assets/images/profileImg.png")
              }
              style={styles.avatar}
            />
            <View style={styles.uploadIcon}>
              <Ionicons name="arrow-up-circle" size={28} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
          <Text style={styles.uploadText}>Upload Image</Text>

          <TouchableOpacity style={styles.avatarButton}>
            <Image
              source={require("../../assets/images/avatar.png")}
              style={{
                width: 30,
                height: 30,
                borderRadius: 15,
                marginRight: 10,
              }}
            />
            <Text style={styles.avatarButtonText}>Make your own Avatar</Text>
          </TouchableOpacity>
        </View>

        {/* Input Fields */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Full Name"
            placeholderTextColor="#777"
            value={name}
            onChangeText={setName}
          />

          {/* Phone */}
          <View style={styles.rowInput}>
            <TextInput
              style={[styles.textInput, styles.flexInput]}
              placeholder="Enter phone number"
              placeholderTextColor="#777"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
            <TouchableOpacity style={styles.rightButton}>
              <Text style={styles.rightButtonText}>Verify</Text>
            </TouchableOpacity>
          </View>

          {/* Email */}
          <View style={styles.rowInput}>
            <TextInput
              style={[styles.textInput, styles.flexInput]}
              placeholder="Enter your email"
              placeholderTextColor="#777"
              value={email}
              onChangeText={setEmail}
            />
            <TouchableOpacity style={styles.rightButton}>
              <Text style={styles.rightButtonText}>Edit</Text>
            </TouchableOpacity>
            <Ionicons
              name="checkmark-circle"
              size={20}
              color="green"
              style={{ marginLeft: 8 }}
            />
          </View>

          {/* About */}
          <TextInput
            style={[styles.textInput, { height: 80, textAlignVertical: "top" }]}
            placeholder="About"
            placeholderTextColor="#777"
            multiline
            numberOfLines={4}
            value={about}
            onChangeText={setAbout}
          />

          {/* Gender Dropdown */}
          <View style={styles.dropdownContainer}>
            <Picker
              selectedValue={gender}
              onValueChange={(value) => setGender(value)}
              style={styles.picker}
            >
              <Picker.Item label="Select Gender" value="" />
              <Picker.Item label="Male" value="male" />
              <Picker.Item label="Female" value="female" />
              <Picker.Item label="Other" value="other" />
            </Picker>
          </View>

          {/* Date of Birth + Age */}
          <View style={styles.rowInput}>
            <TouchableOpacity
              style={[styles.textInput, styles.flexInput]}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={{ color: dob ? "#000" : "#777" }}>
                {dob
                  ? dob.toLocaleDateString()
                  : "Select date of birth"}
              </Text>
            </TouchableOpacity>

            <View style={[styles.textInput, styles.ageBox]}>
              <Text style={{ color: age ? "#000" : "#777" }}>
                {age ? `${age} yrs` : "Age Today"}
              </Text>
            </View>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={dob || new Date()}
              mode="date"
              display="default"
              onChange={onDateChange}
            />
          )}

          {/* Address */}
          <TextInput
            style={styles.textInput}
            placeholder="Enter address"
            placeholderTextColor="#777"
          />

          {/* Language Dropdown */}
          <View style={styles.dropdownContainer}>
            <Picker
              selectedValue={language}
              onValueChange={(value) => setLanguage(value)}
              style={styles.picker}
            >
              <Picker.Item label="Select language" value="" />
              {availableLanguages.map((lang) => (
                <Picker.Item key={lang} label={lang} value={lang} />
              ))}
            </Picker>
          </View>

          {/* Sports Dropdown */}
          <Text style={styles.label}>My Sports</Text>
          <View style={styles.dropdownContainer}>
            <Picker
              selectedValue={selectedSport}
              onValueChange={(value) => {
                setSelectedSport(value);
                handleAddSport(value);
              }}
              style={styles.picker}
            >
              <Picker.Item label="Select Sports" value="" />
              {availableSports.map((sport) => (
                <Picker.Item key={sport} label={sport} value={sport} />
              ))}
            </Picker>
          </View>

          <View style={styles.sportsContainer}>
            {sports.map((sport, index) => (
              <View key={index} style={styles.sportTag}>
                <Text style={styles.sportText}>{sport}</Text>
                <TouchableOpacity onPress={() => handleRemoveSport(sport)}>
                  <Ionicons name="close-circle" size={16} color="#000" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* Save Button */}
        <View style={{ width: "100%", marginTop: 30 }}>
          <GradientButton
            title="Save"
            onPress={() => router.push("/(tabs)")}
            buttonWidth="100%"
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 25,
    paddingBottom: 60,
    marginTop: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 25,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#fff",
  },
  uploadIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#030060",
    borderRadius: 20,
    padding: 2,
  },
  uploadText: {
    color: "#fff",
    marginTop: 10,
    fontSize: 14,
  },
  avatarButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#001a8c",
    borderColor: "#00b0ff",
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginTop: 15,
  },
  avatarButtonText: {
    color: "#fff",
    fontSize: 14,
  },
  inputContainer: {
    marginTop: 10,
  },
  textInput: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: Platform.OS === "ios" ? 12 : 10,
    fontSize: 15,
    color: "#000",
    marginBottom: 15,
  },
  rowInput: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  flexInput: {
    flex: 1,
  },
  rightButton: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginLeft: 8,
    marginBottom: 12,
  },
  rightButtonText: {
    color: "#007bff",
    fontSize: 14,
    fontWeight: "600",
  },
  dropdownContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 15,
    overflow: "hidden",
  },
  picker: {
    color: "#000",
  },
  ageBox: {
    width: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 8,
  },
  sportsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  sportTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 6,
    marginBottom: 6,
  },
  sportText: {
    color: "#000",
    marginRight: 6,
  },
});

import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import {useRouter} from 'expo-router'

export default function TalkScreen() {
  const router = useRouter();
  const [talkContent, setTalkContent] = useState('');
  const [visibility, setVisibility] = useState('Public');

  return (
    <LinearGradient colors={['#1A0033', '#000066']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={()=>router.push('/')}>
          <Ionicons name="close" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Write a Talk</Text>
        <TouchableOpacity onPress={()=>router.push('/')}>
          <Ionicons name="checkmark" size={24} color="#2196F3" />
        </TouchableOpacity>
      </View>

      {/* Profile and Visibility */}
      <View style={styles.profileSection}>
        <Image
          source={require('../../assets/images/profile.jpg')}
          style={styles.profileImage}
          resizeMode="cover"
        />
        <Text style={styles.profileName}>Ava</Text>
        <TouchableOpacity style={styles.visibilityButton}>
           <Ionicons name="earth" size={16} color="#FFFFFF" />
          <Text style={styles.visibilityText}>{visibility}</Text>
          <MaterialIcons name="arrow-drop-down" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Text Input */}
      <TextInput
        style={styles.textInput}
        placeholder="What do you want to talk about..."
        placeholderTextColor="#666"
        value={talkContent}
        onChangeText={setTalkContent}
        multiline
        numberOfLines={10}
      />

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.generateButton}>
          <Ionicons name="star" size={20} color="#FFFFFF" style={styles.generateIcon} />
          <Text style={styles.generateText}>Generate with AI</Text>
        </TouchableOpacity>
        <View style={styles.rightActions}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="image" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="videocam" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 30,
    height: 30,
    borderRadius: 20,
    marginRight: 10,
  },
  profileName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  visibilityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    paddingVertical: 5,
    paddingHorizontal: 10,
    gap: 5,
  },
  visibilityText: {
    color: '#FFFFFF',
    fontSize: 14,
    marginRight: 5,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#E6E6FA',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: '#000',
    textAlignVertical: 'top',
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingBottom: 20,
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  generateIcon: {
    marginRight: 5,
  },
  generateText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  rightActions: {
    flexDirection: 'row',
  },
  iconButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 10,
    marginLeft: 10,
  },
});
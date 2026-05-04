import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { ArrowLeft, Camera, Globe, Moon, Sun } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EditProfileScreen() {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('English (US)');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const savedProfile = await AsyncStorage.getItem('userProfile');
      if (savedProfile) {
        const profile = JSON.parse(savedProfile);
        setName(profile.name || 'Productive User');
        setUsername(profile.username || '');
        setBio(profile.bio || '');
        setIsDarkMode(profile.isDarkMode || false);
      } else {
        setName('Productive User');
        setUsername('user@productivity.app');
        setBio('');
      }
    } catch (error) {
      setName('Productive User');
      setUsername('user@productivity.app');
    }
  };

  const saveProfile = async () => {
    try {
      const profile = {
        name,
        username,
        bio,
        isDarkMode,
        language,
      };
      await AsyncStorage.setItem('userProfile', JSON.stringify(profile));
      Alert.alert('Success', 'Profile updated successfully!', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save profile');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={24} color="#1A1A2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Image */}
        <View style={styles.imageSection}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/300?img=11' }}
              style={styles.profileImage}
            />
            <TouchableOpacity style={styles.cameraBtn}>
              <Camera size={16} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.changePhoto}>Change Photo</Text>
        </View>

        {/* Form Fields */}
        <View style={styles.formSection}>
          <Text style={styles.label}>NAMA LENGKAP</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholderTextColor="#ADB5BD"
          />

          <Text style={styles.label}>USERNAME / ID</Text>
          <View style={styles.inputWithIcon}>
            <TextInput
              style={[styles.input, styles.inputFlex]}
              value={username}
              onChangeText={setUsername}
              placeholderTextColor="#ADB5BD"
            />
          </View>

          <Text style={styles.label}>BIO / STATUS</Text>
          <TextInput
            style={[styles.input, styles.bioInput]}
            value={bio}
            onChangeText={setBio}
            multiline
            numberOfLines={4}
            placeholderTextColor="#ADB5BD"
          />
        </View>

        {/* Preferences */}
        <View style={styles.preferencesSection}>
          <Text style={styles.sectionTitle}>Preferensi</Text>
          
          {/* Appearance Toggle */}
          <View style={styles.preferenceItem}>
            <View style={styles.preferenceLeft}>
              <View style={[styles.iconBox, { backgroundColor: '#E9ECEF' }]}>
                {isDarkMode ? <Moon size={20} color="#495057" /> : <Sun size={20} color="#495057" />}
              </View>
              <View>
                <Text style={styles.preferenceTitle}>Appearance</Text>
                <Text style={styles.preferenceValue}>{isDarkMode ? 'Dark' : 'Light'}</Text>
              </View>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={setIsDarkMode}
              trackColor={{ false: '#DEE2E6', true: '#7B61FF' }}
              thumbColor={isDarkMode ? '#fff' : '#fff'}
            />
          </View>

          {/* Language Selector */}
          <TouchableOpacity style={styles.preferenceItem}>
            <View style={styles.preferenceLeft}>
              <View style={[styles.iconBox, { backgroundColor: '#E3F2FD' }]}>
                <Globe size={20} color="#1976D2" />
              </View>
              <View>
                <Text style={styles.preferenceTitle}>Bahasa / Language</Text>
                <Text style={styles.preferenceValue}>{language}</Text>
              </View>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Danger Zone */}
        <View style={styles.dangerSection}>
          <TouchableOpacity style={styles.dangerButton}>
            <Text style={styles.dangerText}>Disable Account</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.dangerButton, styles.deleteButton]}>
            <Text style={[styles.dangerText, styles.deleteText]}>Delete Account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
  },
  backBtn: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  saveBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#7B61FF',
    borderRadius: 20,
  },
  saveText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  content: {
    flex: 1,
  },
  imageSection: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  imageContainer: {
    position: 'relative',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#7B61FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  changePhoto: {
    marginTop: 12,
    fontSize: 14,
    color: '#7B61FF',
    fontWeight: '600',
  },
  formSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 12,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ADB5BD',
    letterSpacing: 1,
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    fontSize: 16,
    color: '#1A1A2E',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  inputFlex: {
    flex: 1,
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  bioInput: {
    height: 100,
    textAlignVertical: 'top',
    borderBottomWidth: 0,
  },
  preferencesSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 16,
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F5',
  },
  preferenceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  preferenceTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  preferenceValue: {
    fontSize: 13,
    color: '#868E96',
    marginTop: 2,
  },
  chevron: {
    fontSize: 20,
    color: '#ADB5BD',
  },
  dangerSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 30,
  },
  dangerButton: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F5',
  },
  dangerText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#DC3545',
  },
  deleteButton: {
    borderBottomWidth: 0,
  },
  deleteText: {
    color: '#DC3545',
  },
});
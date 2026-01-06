import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Image, TextInput, ScrollView, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';

export default function ProfileScreen({ navigation }) {
  const [userEmail, setUserEmail] = useState('');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [editing, setEditing] = useState(false);
  
  // Load user data when component mounts
  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const currentUserJSON = await AsyncStorage.getItem('currentUser');
      if (currentUserJSON) {
        const userData = JSON.parse(currentUserJSON);
        setUserEmail(userData.email);
        setAddress(userData.address || '');
        setCountry(userData.country || '');
        setDateOfBirth(userData.dateOfBirth || '');
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const saveUserInfo = async () => {
    try {
      // Get current user data
      const currentUserJSON = await AsyncStorage.getItem('currentUser');
      if (currentUserJSON) {
        const userData = JSON.parse(currentUserJSON);
        
        // Add new profile information
        const updatedUserData = {
          ...userData,
          address,
          country,
          dateOfBirth
        };
        
        // Update current user data
        await AsyncStorage.setItem('currentUser', JSON.stringify(updatedUserData));
        
        // Also update in the users array
        const usersJSON = await AsyncStorage.getItem('users');
        if (usersJSON) {
          const users = JSON.parse(usersJSON);
          const updatedUsers = users.map(user => 
            user.email === userData.email ? { ...user, address, country, dateOfBirth } : user
          );
          await AsyncStorage.setItem('users', JSON.stringify(updatedUsers));
        }
        
        Alert.alert('Success', 'Profile information updated successfully!');
        setEditing(false);
      }
    } catch (error) {
      console.error('Error saving user data:', error);
      Alert.alert('Error', 'Failed to save profile information.');
    }
  };

  const handleLogout = async () => {
    try {
      // Clear current user data
      await AsyncStorage.removeItem('currentUser');
      // Clear any auth tokens or session data if needed
      await AsyncStorage.removeItem('userToken');
      // Navigate to Welcome Screen
      navigation.reset({
        index: 0,
        routes: [{ name: 'Welcome' }],
      });
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image 
            source={require('../assets/leftback.png')} 
            style={styles.backButtonIcon}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Profile</Text>
        <View style={styles.placeholder}></View>
      </View>
      
      <View style={styles.content}>
        <View style={styles.profileContainer}>
          <Image source={require('../assets/profile1.png')} style={styles.profileImage} />
          <Text style={styles.name}>{userEmail || 'User'}</Text>
        </View>
        
        <View style={styles.infoContainer}>
          {editing ? (
            <>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Address</Text>
                <TextInput
                  style={styles.input}
                  value={address}
                  onChangeText={setAddress}
                  placeholder="Enter your address"
                  placeholderTextColor="#888"
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Country</Text>
                <TextInput
                  style={styles.input}
                  value={country}
                  onChangeText={setCountry}
                  placeholder="Enter your country"
                  placeholderTextColor="#888"
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Date of Birth</Text>
                <TextInput
                  style={styles.input}
                  value={dateOfBirth}
                  onChangeText={setDateOfBirth}
                  placeholder="MM/DD/YYYY"
                  placeholderTextColor="#888"
                  keyboardType="numbers-and-punctuation"
                />
              </View>
              
              <TouchableOpacity style={styles.saveButton} onPress={saveUserInfo}>
                <Text style={styles.buttonText}>Save Information</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.cancelButton} onPress={() => setEditing(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <View style={styles.infoCard}>
                <Text style={styles.infoLabel}>Address:</Text>
                <Text style={styles.infoValue}>{address || 'Not provided'}</Text>
              </View>
              
              <View style={styles.infoCard}>
                <Text style={styles.infoLabel}>Country:</Text>
                <Text style={styles.infoValue}>{country || 'Not provided'}</Text>
              </View>
              
              <View style={styles.infoCard}>
                <Text style={styles.infoLabel}>Date of Birth:</Text>
                <Text style={styles.infoValue}>{dateOfBirth || 'Not provided'}</Text>
              </View>
              
              <TouchableOpacity style={styles.editButton} onPress={() => setEditing(true)}>
                <Text style={styles.buttonText}>Edit Profile</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
        
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
      
      <StatusBar style="dark" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 15,
    paddingBottom: 10,
    backgroundColor: '#fff',
  },
  backButton: {
    padding: 8,
  },
  backButtonIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  placeholder: {
    width: 24,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 4,
    borderColor: 'white',
    backgroundColor: '#eee',
  },
  name: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  infoContainer: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  infoCard: {
    flexDirection: 'row',
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    width: '35%',
  },
  infoValue: {
    fontSize: 16,
    color: '#666',
    flex: 1,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  editButton: {
    backgroundColor: '#2B5593',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButton: {
    backgroundColor: '#2B5593',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  cancelText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '500',
  },
  logoutButton: {
    backgroundColor: '#AE4646',
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 8,
    marginVertical: 20,
    width: '100%',
    alignItems: 'center',
  },
  logoutText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});
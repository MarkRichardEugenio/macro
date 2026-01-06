import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please Enter All Fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.(com|me)$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Invalid Email', 'Enter a valid email address (@, .com, .me)');
      return;
    }

    try {
      const existingUsersJSON = await AsyncStorage.getItem('users');
      let users = existingUsersJSON ? JSON.parse(existingUsersJSON) : [];
      
      const userExists = users.some(user => user.email === email);
      
      if (userExists) {
        Alert.alert('Error', 'User with this email already exists');
        return;
      }
      
      users.push({ email, password });
      await AsyncStorage.setItem('users', JSON.stringify(users));
      
      Alert.alert('Success', 'Registration Successful');
      navigation.navigate('Login');
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Error Saving Data');
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <StatusBar style="light" />
      
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.container}
      >
        <View style={styles.registerBox}>
          <Text style={styles.title}>Hello Again!</Text>
          <Text style={styles.subtitle}>Please Sign up your account.</Text>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              placeholderTextColor="#888"
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              placeholderTextColor="#888"
            />
          </View>

          {/* Register Button */}
          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Sign up</Text>
          </TouchableOpacity>

          {/* Navigation to Login */}
          <View style={styles.signInContainer}>
            <Text style={styles.signInText}>Already had account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.signInLink}>Log in now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#2B5593', 
  },
  container: {
    flex: 1,
  },
  registerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '10%', 
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: '#E0E0E0',
    marginBottom: 40,
    textAlign: 'center',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 15,
    borderRadius: 15,
    backgroundColor: '#FFFFFF', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  input: {
    width: '100%',
    height: 55,
    paddingHorizontal: 20,
    color: '#333',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#1C1C1C', 
    borderRadius: 15,
    height: 55,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: 20,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  signInContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  signInText: {
    color: '#E0E0E0',
    fontSize: 14,
  },
  signInLink: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
    textDecorationLine: 'underline',
  }
});
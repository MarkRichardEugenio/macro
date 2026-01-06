import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform, 
  Alert 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleLogin = async () => {
    try {
      const usersJSON = await AsyncStorage.getItem('users');
      
      if (!usersJSON) {
        Alert.alert('Login Failed', 'No users found. Please register first.');
        return;
      }
      
      const users = JSON.parse(usersJSON);
      
      const matchedUser = users.find(user => 
        user.email === email && user.password === password
      );
      
      if (matchedUser) {
        Alert.alert('Success', 'Logged in successfully!');
        await AsyncStorage.setItem('currentUser', JSON.stringify(matchedUser));
        navigation.navigate('Splash');
      } else {
        Alert.alert('Error', 'Invalid Email or Password');
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'An error occurred during login');
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <StatusBar style="light" />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.container}
      >
        <View style={styles.loginBox}>
          <Text style={styles.title}>Hello Again!</Text>
          <Text style={styles.subtitle}>Please Log in to your account.</Text>
          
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
          
          {/* Sign In Button */}
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Log In</Text>
          </TouchableOpacity>
          
          {/* Navigation to Register */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.registerLink}>Register now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#2B5593', 
  },
  container: {
    flex: 1,
  },
  loginBox: {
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
    
    elevation: 3,
    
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
  registerContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  registerText: {
    color: '#E0E0E0',
    fontSize: 14,
  },
  registerLink: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
    textDecorationLine: 'underline',
  }
});

export default LoginScreen;
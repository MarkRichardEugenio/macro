import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  StatusBar 
} from 'react-native';

const WelcomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.mainContainer}>
      <StatusBar barStyle="light-content" />
      
      {/* Top Content Area */}
      <View style={styles.contentContainer}>
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>MACRO</Text>
          <View style={styles.logoUnderline} />
        </View>
        
        {/* Tagline */}
        <Text style={styles.tagline}>Bringing Vision to Life</Text>
        
        {/* Main headline */}
        <View style={styles.headlineContainer}>
          <Text style={styles.headline}>Discover Your</Text>
          <Text style={styles.headline}>Best Products</Text>
          <Text style={styles.headline}>Here..</Text>
        </View>
        
        {/* Description */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.description}>Step into a world of stunning visuals.</Text>
          <Text style={styles.description}>Find your perfect TV with us today.</Text>
        </View>
      </View>
      
      {/* Responsive Button section at the bottom */}
      <View style={styles.buttonSection}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.signUpButton]}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.buttonText}>Sign up</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.button, styles.signInButton]}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.buttonText}>Log in</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#2B5593', 
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: '10%', 
  },
  logoPlaceholder: {
    marginBottom: 20,
    alignItems: 'center',
  },
  logoText: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  logoUnderline: {
    height: 4,
    width: 40,
    backgroundColor: '#FFFFFF',
    marginTop: 5,
  },
  tagline: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: '400',
  },
  headlineContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  headline: {
    fontSize: 36, 
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 44,
  },
  descriptionContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: '#E0E0E0',
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonSection: {
    backgroundColor: '#1C1C1C',
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  button: {
    paddingVertical: 16,
    borderRadius: 15,
    width: '47%', 
    alignItems: 'center',
    justifyContent: 'center',
  },
  signUpButton: {
    backgroundColor: '#3D6CB9',
  },
  signInButton: {
    backgroundColor: '#4A4A4A', 
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default WelcomeScreen;
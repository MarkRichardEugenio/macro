import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';

export default function HomeScreen({ navigation }) {
  const [userEmail, setUserEmail] = useState('');
  
  // Load user data when component mounts
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const currentUserJSON = await AsyncStorage.getItem('currentUser');
        if (currentUserJSON) {
          const userData = JSON.parse(currentUserJSON);
          setUserEmail(userData.email);
        }
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    };
    
    loadUserData();
    
    // Add listener to reload data when screen is focused
    const unsubscribe = navigation.addListener('focus', loadUserData);
    
    // Clean up the listener when component unmounts
    return unsubscribe;
  }, [navigation]);
  
  // Get first part of email (before @) for display
  const displayName = userEmail ? userEmail.split('@')[0] : 'Guest';

  const DATA = [
    { id: 1, name: 'KD-32W830L', price: '$350.00', brand: 'Sony', description:'See a sharper, clearer, more lifelike picture See pictures full of vivid detail and texture. X-Reality™ PRO upscales every pixel for exceptional clarity, analyzing frames and matching each scene with our unique database to refine images and reduce noise. Every image, alive with vivid colors Live Color expands colors of images to the reproducible colors of the TV so everything you see looks vivid and real.', image: require('../assets/tv3.png') },
    { id: 2, name: 'Devant 43STW101', price: '$300.00', brand: 'Devant', description:'Your Smart TV Essential powered by webOS Hub The webOS Hub offers an intuitive and user-friendly interface, making it easy for users to navigate through various apps, settings, and content. With features like the Home Dashboard and Remote, users can access their favorite apps, streaming services, and connected devices with just a few clicks or voice commands. The webOS Hub provides access to a wide range of apps and content including popular streaming services, games, and more, ensuring users have plenty of entertainment options to choose from.', image: require('../assets/tv4.png') },
    { id: 3, name: 'Hisense 75A6K', price: '$970.55', brand: 'Hisense', description:'Experience stunning visuals with the Hisense 75A6K 75-inch 4K Ultra HD Google TV, designed for immersive entertainment. With its vibrant LED display and 4K resolution, every scene comes to life, making it perfect for movie nights or gaming sessions. Enjoy seamless streaming with built-in access to Netflix and YouTube, ensuring endless entertainment options. The included FREE wall bracket allows for easy installation, enhancing your living space. Ideal for families and entertainment enthusiasts, this TV combines quality and convenience for an exceptional viewing experience.', image: require('../assets/tv2.png') },
    { id: 4, name: 'SAMSUNG DU7660', price: '$459.59', brand: 'Samsung', description:' New realm of home entertainment with the SAMSUNG DU7660 Smart TV. Dive into stunning visuals and captivating sound with its 50-inch LED 4K Ultra HD Display equipped with advanced 4K upscaling technology. With a 60 Hz refresh rate, every frame is rendered with exceptional clarity and smoothness, bringing your favorite movies, shows, and games to life like never before.', image: require('../assets/tv1.png') },
    { id: 5, name: 'Sony KD-55X75K', price: '$559.59', brand: 'Sony', description:'Powerful TV processing that delivers a picture that is smooth and clear, full of rich colors and detailed contrast. See glorious 4K pictures, rich with real-world detail and texture, exclusively powered by our 4K HDR Processor X1™. Images filmed in 2K and even HD are upscaled close to 4K levels of detail by 4K X-Reality™ PRO using a unique 4K database. Enjoy smooth and sharp details even in fast-moving sequences in sports, action movies, and games to be seen with lifelike clarity. See all your favourite movies in a new way with more drama and realism on a 4K Ultra HD TV that’s designed to create a real theatre experience at home. Dolby Vision™ brings scenes to life authentically while Dolby Atmos™ fills the room with immersive sound.', image: require('../assets/tv5.png') },
    { id: 6, name: 'Samsung QN800D', price: '$1099.00', brand: 'Samsung', description:'Transform your living room into a cinematic masterpiece with the Samsung Neo QLED 8K Smart TV. With its unparalleled picture quality, sleek design, advanced upscaling capabilities, and immersive audio technology, it’s more than just a TV—it’s a window to a world of endless entertainment possibilities. Featuring 8K Quantum Matrix Technology Pro, every pixel on the screen is precisely controlled to deliver stunning clarity, vibrant colors, and unrivaled contrast. Dive into the heart of the action as each scene comes to life with lifelike detail and breathtaking realism, setting a new standard for visual excellence. Experience the artistry of design with Infinity One Design. Crafted with elegance and sophistication, this TV seamlessly blends into any living space, while its sleek profile and minimalist aesthetics elevate the ambiance of your room, making it a statement piece in itself.', image: require('../assets/tv6.png') },
    { id: 7, name: 'LG 55QNED80TSA', price: '$700.00', brand: 'LG', description:'a5 Gen7 AI Processor 4K utilizes AI capabilities to enhance both picture and sound quality in real-time. It optimizes every scene for clarity and precision, ensuring you enjoy the best possible visual and auditory experience. Whether you’re streaming your favorite show, watching a movie, or gaming, the a5 Gen7 AI Processor 4K ensures smooth performance and vibrant visuals. (Quantum Dot+ Nano Color Technology ) This innovative technology combines the power of quantum dots and Nano Cell particles to produce a wider spectrum of colors and greater detail. The result is richer, more vibrant colors and enhanced picture quality that brings every scene to life with breathtaking realism.', image: require('../assets/tv7.png') },
    { id: 8, name: 'TCL LED-43C655', price: '$370.29', brand: 'TCL', description:'The TCL QLED 43C655 Google TV is here to elevate your home entertainment experience with a series of awesome features that simply make cinematography sensory appealing. It has Dolby Vision and Dolby Atmos that together create a theater-like ambiance from spatial surround sound up to enhanced and detailed content. Plus, this Google TV comes with multiple eye care to ensure protection for your eyes even after long hours of watching. Grab your Google TV from TCL only here at abenson.com.', image: require('../assets/tv8.png') },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Text style={styles.shopname}>Micro Essence</Text>
          <Text style={styles.greeting}>Good day, {displayName}!</Text>
        </View>
        <TouchableOpacity 
          style={styles.profileContainer}
          onPress={() => navigation.navigate('Profile')}
        >
          <Image source={require('../assets/profile1.png')} style={styles.profileIcon} />
        
        </TouchableOpacity>
      </View>

      {/* Main content */}
      <Text style={styles.brandTitle}>Tv Brands</Text>
      <FlatList
        data={DATA}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              style={styles.item}
              onPress={() => navigation.navigate('Details', { product: item })}
            >
              <Image source={item.image} style={styles.productImg} />
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productbrand}>{item.brand}</Text>
            </TouchableOpacity>
          );
        }}
      />
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 15,
    backgroundColor: '#f0f0f0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  userInfo: {
    flexDirection: 'column',
  },
  greeting: {
    color: '#666',
    fontSize: 14,
  },
  shopname: {
    color: '#333',
    fontSize: 18,
    fontWeight: 'bold',
  },
  profileContainer: {
    position: 'relative',
    width: 40,
    height: 40,
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
 
  brandTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    marginLeft: 5,
  },
  item: {
    flex: 1,
    margin: 5,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  productImg: {
    width: '100%',
    height: 120,
    borderRadius: 5,
    marginBottom: 10,
    resizeMode: 'contain',
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  productbrand: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';

export default function DetailsScreen({ route, navigation }) {
  const { product } = route.params;
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const addToCart = async () => {
    setIsAddingToCart(true);
    try {
      // Get current cart items
      const existingCartJSON = await AsyncStorage.getItem('cartItems');
      let cartItems = [];
      
      if (existingCartJSON) {
        cartItems = JSON.parse(existingCartJSON);
      }
      
      // Check if product already in cart
      const existingItemIndex = cartItems.findIndex(item => item.id === product.id);
      
      if (existingItemIndex !== -1) {
        // Product exists in cart, increment quantity
        cartItems[existingItemIndex].quantity += 1;
      } else {
        // Add new product to cart
        cartItems.push({
          ...product,
          quantity: 1
        });
      }
      
      // Save updated cart
      await AsyncStorage.setItem('cartItems', JSON.stringify(cartItems));
      
      Alert.alert('Success', 'Item added to cart successfully!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      Alert.alert('Error', 'Failed to add item to cart.');
    } finally {
      setIsAddingToCart(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image 
            source={require('../assets/leftback.png')} 
            style={styles.backButtonIcon} 
          />
        </TouchableOpacity>
      </View>

      <View style={styles.imageContainer}>
        <Image source={product.image} style={styles.productImage} />
      </View>

      <View style={styles.detailsCard}>
        <View style={styles.headerSection}>
          <View>
            <Text style={styles.productTitle}>{product.name}</Text>
            <Text style={styles.brandText}>{product.brand}</Text>
          </View>
          <Text style={styles.priceText}>{product.price}</Text>
        </View>

        <TouchableOpacity 
          style={[styles.addToCartButton, isAddingToCart && styles.disabledButton]} 
          onPress={addToCart}
          disabled={isAddingToCart}
        >
          <Text style={styles.addToCartText}>
            {isAddingToCart ? 'Adding...' : 'Add to Cart'}
          </Text>
        </TouchableOpacity>

        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.descriptionText}>
            {product.description}
          </Text>
        </View>
      </View>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 15,
    paddingTop: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  imageContainer: {
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 20,
  },
  productImage: {
    width: '80%',
    height: 200,
    resizeMode: 'contain',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },
  detailsCard: {
    backgroundColor: 'white',
    marginTop: 15,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    padding: 20,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  productTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  brandText: {
    fontSize: 14,
    color: '#666',
  },
  priceText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  addToCartButton: {
    backgroundColor: '#ff8c00',
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  disabledButton: {
    backgroundColor: '#cccccc',
  },
  addToCartText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  detailsSection: {
    backgroundColor: '#2c3e50',
    borderRadius: 10,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 15,
  },
  descriptionText: {
    color: 'white',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
});
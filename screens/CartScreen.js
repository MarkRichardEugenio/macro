import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, Image, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CartScreen({ navigation }) {
  const [cartItems, setCartItems] = useState([]);
  const [appliedVoucher, setAppliedVoucher] = useState(null);
  
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadCartItems();
      loadAppliedVoucher();
    });
    
    return unsubscribe;
  }, [navigation]);
  
  const loadCartItems = async () => {
    try {
      const cartData = await AsyncStorage.getItem('cartItems');
      if (cartData) {
        setCartItems(JSON.parse(cartData));
      }
    } catch (error) {
      console.error('Failed to load cart items:', error);
    }
  };
  
  const loadAppliedVoucher = async () => {
    try {
      const voucherData = await AsyncStorage.getItem('appliedVoucher');
      if (voucherData) {
        // Make sure we're properly parsing the voucher data
        const parsedVoucher = JSON.parse(voucherData);
        setAppliedVoucher(parsedVoucher);
      } else {
        setAppliedVoucher(null);
      }
    } catch (error) {
      console.error('Failed to load voucher:', error);
      // Reset voucher state if there's an error
      setAppliedVoucher(null);
    }
  };
  
  const saveCartItems = async (items) => {
    try {
      await AsyncStorage.setItem('cartItems', JSON.stringify(items));
      setCartItems(items);
    } catch (error) {
      console.error('Failed to save cart items:', error);
    }
  };
  
  const updateQuantity = (id, change) => {
    const updatedCart = cartItems.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        // Ensure quantity doesn't go below 1
        return { ...item, quantity: newQuantity < 1 ? 1 : newQuantity };
      }
      return item;
    });
    
    saveCartItems(updatedCart);
  };
  
  const removeItem = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    saveCartItems(updatedCart);
  };
  
  const confirmRemoveItem = (id, itemName) => {
    Alert.alert(
      "Delete Order",
      "Are you sure you want to delete this order?",
      [
        {
          text: "No",
          style: "cancel"
        },
        { 
          text: "Yes", 
          onPress: () => removeItem(id),
          style: "destructive"
        }
      ]
    );
  };
  
  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      Alert.alert('Cart Empty', 'Please add items to your cart first.');
      return;
    }
    
    try {
      // Get existing orders or create a new array
      const existingOrdersJSON = await AsyncStorage.getItem('orders');
      let orders = [];
      
      if (existingOrdersJSON) {
        orders = JSON.parse(existingOrdersJSON);
      }
      
      // Calculate the final total including any discounts
      const subtotal = calculateTotal();
      const finalTotal = calculateGrandTotal();
      
      // Calculate discount amount if voucher applied
      const discountAmount = calculateDiscountAmount(subtotal);
      
      // Create a new order with current date and cart items
      const newOrder = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        items: cartItems,
        subtotal: subtotal,
        voucher: appliedVoucher ? appliedVoucher.voucher : null,
        discountAmount: discountAmount,
        total: finalTotal // This now correctly reflects the discounted price
      };
      
      // Add new order to orders array
      orders.push(newOrder);
      
      // Save updated orders to AsyncStorage
      await AsyncStorage.setItem('orders', JSON.stringify(orders));
      
      // Clear the cart and remove applied voucher after checkout
      await AsyncStorage.removeItem('appliedVoucher');
      setAppliedVoucher(null);
      saveCartItems([]);
      
      // Modified alert - simple text message without function buttons
      Alert.alert(
        'Success', 
        'Your order is successfully placed!'
      );
      
      
    } catch (error) {
      console.error('Failed to process order:', error);
      Alert.alert('Error', 'Failed to process your order.');
    }
  };
  
  // Calculate total price without discount
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('$', ''));
      return total + (price * item.quantity);
    }, 0);
  };
  
  // Calculate discount amount
  const calculateDiscountAmount = (subtotal) => {
    if (!appliedVoucher || !appliedVoucher.voucher || !appliedVoucher.voucher.discount) {
      return 0;
    }
    return subtotal * appliedVoucher.voucher.discount;
  };
  
  // Calculate grand total with any applied discount
  const calculateGrandTotal = () => {
    const subtotal = calculateTotal();
    const shipping = 0; // Free shipping for now
    const discountAmount = calculateDiscountAmount(subtotal);
    
    return subtotal + shipping - discountAmount;
  };
  
  const removeVoucher = async () => {
    try {
      await AsyncStorage.removeItem('appliedVoucher');
      setAppliedVoucher(null);
      Alert.alert('Voucher Removed', 'The discount has been removed from your cart.');
    } catch (error) {
      console.error('Failed to remove voucher:', error);
    }
  };
  
  const total = calculateTotal();
  const shipping = 0; // Free shipping for now
  const grandTotal = calculateGrandTotal();
  
  // Calculate discount amount if a voucher is applied
  const discountAmount = calculateDiscountAmount(total);
  
  // Function to safely access voucher code
  const getVoucherCode = () => {
    if (appliedVoucher && appliedVoucher.voucher && appliedVoucher.voucher.code) {
      return appliedVoucher.voucher.code;
    }
    return '';
  };
  
  return (
    <View style={styles.container}>
      {/* Header with back button and history button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image 
            source={require('../assets/leftback.png')} 
            style={styles.backButtonIcon}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Cart</Text>
        <TouchableOpacity onPress={() => navigation.navigate('History')} style={styles.historyButton}>
          <Image 
            source={require('../assets/history.png')} 
            style={styles.historyIcon}
          />
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.itemsContainer}>
        {cartItems.length > 0 ? (
          cartItems.map((item) => (
            <View key={item.id} style={styles.cartItem}>
              <Image source={item.image} style={styles.itemImage} />
              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemBrand}>{item.brand}</Text>
                <Text style={styles.itemPrice}>{item.price}</Text>
              </View>
              <View style={styles.itemControls}>
                <TouchableOpacity onPress={() => confirmRemoveItem(item.id, item.name)} style={styles.deleteButton}>
                  <Image 
                    source={require('../assets/trash.png')} 
                    style={styles.controlIcon}
                  />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => updateQuantity(item.id, -1)} style={styles.quantityButton}>
                  <Image 
                    source={require('../assets/minus.png')} 
                    style={styles.quantityIcon}
                  />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <TouchableOpacity onPress={() => updateQuantity(item.id, 1)} style={styles.quantityButton}>
                  <Image 
                    source={require('../assets/plus.png')} 
                    style={styles.quantityIcon}
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyCartContainer}>
            <Text style={styles.emptyCartText}>Your cart is empty</Text>
            
          </View>
        )}
      </ScrollView>
      
      {/* Summary and checkout */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total:</Text>
          <Text style={styles.summaryValue}>${total.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Shipping:</Text>
          <Text style={styles.summaryValue}>${shipping.toFixed(2)}</Text>
        </View>
        
        {/* Display discount if voucher applied - added null checks */}
        {appliedVoucher && appliedVoucher.voucher && appliedVoucher.voucher.discount > 0 && (
          <View style={styles.discountRow}>
            <View style={styles.discountLabelContainer}>
              <Text style={styles.discountLabel}>
                Discount {appliedVoucher.voucher.code ? `(${appliedVoucher.voucher.code})` : ''}
              </Text>
              <TouchableOpacity onPress={removeVoucher}>
                <Text style={styles.removeVoucherText}>Remove</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.discountValue}>-${discountAmount.toFixed(2)}</Text>
          </View>
        )}
        
        <View style={styles.divider} />
        <View style={styles.summaryRow}>
          <Text style={styles.grandTotalLabel}>Grand Total:</Text>
          <Text style={styles.grandTotalValue}>${grandTotal.toFixed(2)}</Text>
        </View>
        
        <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
          <Text style={styles.checkoutButtonText}>Checkout</Text>
        </TouchableOpacity>

        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={styles.voucherButton} 
            onPress={() => navigation.navigate('Voucher', { 
              grandTotal: total,  // Changed from cartTotal to grandTotal
              cartItems: cartItems  // Added cartItems to pass to VoucherScreen
            })}
          >
            <Text style={styles.voucherButtonText}>
              {appliedVoucher && appliedVoucher.voucher ? 'Change Voucher' : 'Add Voucher'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.historyViewButton} 
            onPress={() => navigation.navigate('History')}
          >
            <Text style={styles.historyViewButtonText}>Order History</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: '#f0f0f0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  backButton: {
    padding: 8,
  },
  backButtonIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  historyButton: {
    padding: 8,
  },
  historyIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    tintColor: '#333',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  itemsContainer: {
    flex: 1,
    paddingHorizontal: 15,
  },
  emptyCartContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 50,
  },
  emptyCartText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  viewHistoryButton: {
    backgroundColor: '#3262A1',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  viewHistoryText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemImage: {
    width: 70,
    height: 70,
    borderRadius: 5,
    marginRight: 10,
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  itemBrand: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  itemControls: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    marginBottom: 8,
  },
  controlIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  quantityButton: {
    width: 24,
    height: 24,
    backgroundColor: '#2B5593',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityIcon: {
    width: 12,
    height: 12,
    resizeMode: 'contain',
    tintColor: 'white',
  },
  quantityText: {
    fontSize: 14,
    marginVertical: 4,
    color: '#333',
  },
  summaryContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  discountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  discountLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  discountLabel: {
    fontSize: 16,
    color: '#8B0000',
    marginRight: 8,
  },
  removeVoucherText: {
    fontSize: 12,
    color: '#2B5593',
    textDecorationLine: 'underline',
  },
  discountValue: {
    fontSize: 16,
    color: '#8B0000',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 8,
  },
  grandTotalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  grandTotalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  checkoutButton: {
    backgroundColor: '#3262A1',
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  checkoutButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  voucherButton: {
    backgroundColor: '#AE4646',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  voucherButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  historyViewButton: {
    backgroundColor: '#2B5593',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    flex: 1,
  },
  historyViewButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});
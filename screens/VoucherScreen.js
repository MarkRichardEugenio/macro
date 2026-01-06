import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  Alert,
  Image
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function VoucherScreen({ route, navigation }) {
  const { grandTotal, cartItems } = route.params || { grandTotal: 0, cartItems: [] };
  const [appliedDiscount, setAppliedDiscount] = useState(null);

  // Available vouchers
  const vouchers = [
    { id: 1, name: '80% Family Voucher Promo!', discount: 0.8 },
    { id: 2, name: '70% Voucher Promo!', discount: 0.7 },
    { id: 3, name: '50% Voucher Promo!', discount: 0.5 },
  ];

  const applyVoucher = async (voucher) => {
    if (!cartItems || cartItems.length === 0) {
      Alert.alert('No Items', 'You have no items in your cart to apply a voucher to.');
      return;
    }

    setAppliedDiscount(voucher);

    // Store only the voucher information without calculating the discounted total here
    try {
      await AsyncStorage.setItem('appliedVoucher', JSON.stringify({
        voucher,
        originalTotal: grandTotal
      }));
      
      // Calculate discount amount for the alert message only
      const discountAmount = grandTotal * voucher.discount;
      
      Alert.alert(
        'Voucher Applied', 
        `You saved $${discountAmount.toFixed(2)} with this voucher!`,
        [
          { 
            text: 'OK', 
            onPress: () => {
              // Navigate back to cart without passing discounted total
              navigation.navigate('Cart');
            }
          }
        ]
      );
    } catch (error) {
      console.error('Error saving voucher:', error);
      Alert.alert('Error', 'Could not apply voucher. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Image 
            source={require('../assets/leftback.png')} 
            style={styles.backButtonIcon}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Voucher page</Text>
        <View style={styles.placeholder}></View>
      </View>

      {/* Voucher Cards */}
      <View style={styles.vouchersContainer}>
        {vouchers.map((voucher) => (
          <TouchableOpacity
            key={voucher.id}
            style={[
              styles.voucherCard,
              appliedDiscount?.id === voucher.id && styles.selectedVoucherCard
            ]}
            onPress={() => applyVoucher(voucher)}
          >
            <Text style={[
              styles.voucherText,
              appliedDiscount?.id === voucher.id && styles.selectedVoucherText
            ]}>
              {voucher.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Applied discount info */}
      {appliedDiscount && (
        <View style={styles.discountInfoContainer}>
          <Text style={styles.discountInfoText}>
            Original Total: ${grandTotal.toFixed(2)}
          </Text>
          <Text style={styles.discountInfoText}>
            Discount: {appliedDiscount.discount * 100}%
          </Text>
          <Text style={styles.discountedTotalText}>
            New Total: ${(grandTotal * (1 - appliedDiscount.discount)).toFixed(2)}
          </Text>
        </View>
      )}

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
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
    textAlign: 'center',
  },
  placeholder: {
    width: 24,
  },
  vouchersContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 20,
  },
  voucherCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  selectedVoucherCard: {
    backgroundColor: '#2B5593',
  },
  voucherText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  selectedVoucherText: {
    color: 'white',
  },
  discountInfoContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  discountInfoText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  discountedTotalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
  },
});
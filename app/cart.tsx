import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CartItem {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

const cartItems: CartItem[] = [
  {
    id: '1',
    name: 'Organic Bananas',
    unitPrice: 349.00,
    quantity: 2,
    totalPrice: 698.00,
  },
  {
    id: '2',
    name: 'Whole Wheat Bread',
    unitPrice: 499.00,
    quantity: 1,
    totalPrice: 499.00,
  },
  {
    id: '3',
    name: 'Greek Yogurt',
    unitPrice: 549.00,
    quantity: 3,
    totalPrice: 1647.00,
  },
  {
    id: '4',
    name: 'Free Range Eggs',
    unitPrice: 699.00,
    quantity: 1,
    totalPrice: 699.00,
  },
];

export default function CartScreen() {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);

  const handleCheckout = () => {
    router.push('/payment');
  };

  const formatPrice = (price: number) => {
    return `Rs. ${price.toFixed(2)}`;
  };

  return (
    <View 
      style={styles.container}
      accessible={true}
      accessibilityRole="main"
      accessibilityLabel="Shopping cart screen"
    >
      {/* Header */}
      <View style={styles.header}>
        <Text 
          style={styles.headerTitle}
          accessible={true}
          accessibilityRole="header"
          accessibilityLabel="Smart Shopping Cart title"
        >
          Smart Shopping Cart
        </Text>
        <View style={styles.headerInfo}>
          <Text 
            style={styles.time}
            accessible={true}
            accessibilityLabel="Current time"
          >
            09:47 AM
          </Text>
          <Text 
            style={styles.date}
            accessible={true}
            accessibilityLabel="Current date"
          >
            Monday, June 23, 2025
          </Text>
        </View>
      </View>

      <View style={styles.mainContent}>
        {/* Shopping Cart List */}
        <View style={styles.cartSection}>
          <Text 
            style={styles.sectionTitle}
            accessible={true}
            accessibilityRole="header"
            accessibilityLabel="Shopping cart section"
          >
            Shopping Cart
          </Text>
          <ScrollView 
            style={styles.cartList} 
            showsVerticalScrollIndicator={false}
            accessible={true}
            accessibilityLabel="Cart items list"
          >
            {cartItems.map((item) => (
              <View 
                key={item.id} 
                style={styles.cartItem}
                accessible={true}
                accessibilityLabel={`${item.name}, quantity ${item.quantity}, total ${formatPrice(item.totalPrice)}`}
              >
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>{formatPrice(item.unitPrice)}</Text>
                </View>
                <View style={styles.itemDetails}>
                  <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
                  <Text style={styles.itemTotal}>{formatPrice(item.totalPrice)}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Cart Summary */}
        <View 
          style={styles.summarySection}
          accessible={true}
          accessibilityLabel="Cart summary section"
        >
          <Text 
            style={styles.sectionTitle}
            accessible={true}
            accessibilityRole="header"
            accessibilityLabel="Cart summary title"
          >
            Cart Summary
          </Text>
          <View style={styles.summaryContent}>
            <View style={styles.summaryRow}>
              <Text 
                style={styles.summaryLabel}
                accessible={true}
                accessibilityLabel="Total items label"
              >
                Total Items:
              </Text>
              <Text 
                style={styles.summaryValue}
                accessible={true}
                accessibilityLabel={`Total items: ${totalItems}`}
              >
                {totalItems}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text 
                style={styles.summaryLabel}
                accessible={true}
                accessibilityLabel="Total amount label"
              >
                Total Amount:
              </Text>
              <Text 
                style={styles.totalAmount}
                accessible={true}
                accessibilityLabel={`Total amount: ${formatPrice(totalAmount)}`}
              >
                {formatPrice(totalAmount)}
              </Text>
            </View>
          </View>
          
          <TouchableOpacity 
            style={styles.checkoutButton}
            onPress={handleCheckout}
            activeOpacity={0.8}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Checkout button"
            accessibilityHint="Proceeds to payment screen"
          >
            <Text style={styles.checkoutButtonText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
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
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  headerInfo: {
    alignItems: 'flex-end',
  },
  time: {
    fontSize: 16,
    color: '#6C757D',
    fontWeight: '600',
  },
  date: {
    fontSize: 14,
    color: '#6C757D',
    marginTop: 4,
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
    padding: 24,
  },
  cartSection: {
    flex: 2,
    marginRight: 24,
  },
  summarySection: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    height: 'fit-content',
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 20,
  },
  cartList: {
    flex: 1,
  },
  cartItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 16,
    color: '#27AE60',
    fontWeight: '600',
  },
  itemDetails: {
    alignItems: 'flex-end',
  },
  itemQuantity: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  summaryContent: {
    marginBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#2C3E50',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#27AE60',
  },
  checkoutButton: {
    backgroundColor: '#3498DB',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 
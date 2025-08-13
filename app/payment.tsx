import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function PaymentScreen() {
  const [isProcessing, setIsProcessing] = useState(true);

  useEffect(() => {
    // Simulate payment processing
    const timer = setTimeout(() => {
      setIsProcessing(false);
      router.push('/mobile-input');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View 
      style={styles.container}
      accessible={true}
      accessibilityRole="main"
      accessibilityLabel="Payment processing screen"
    >
      <Text 
        style={styles.title}
        accessible={true}
        accessibilityRole="header"
        accessibilityLabel="Complete your payment title"
      >
        Complete Your Payment
      </Text>
      
      <View 
        style={styles.qrCard}
        accessible={true}
        accessibilityLabel="QR code card"
      >
        <View 
          style={styles.qrCode}
          accessible={true}
          accessibilityLabel="QR code for payment"
        >
          {/* Placeholder for QR code - in a real app, you'd use a QR code library */}
          <View style={styles.qrPlaceholder}>
            <Text style={styles.qrText}>QR Code</Text>
          </View>
        </View>
        
        <Text 
          style={styles.processingText}
          accessible={true}
          accessibilityLabel="Processing payment status"
        >
          Processing Payment...
        </Text>
        
        <ActivityIndicator 
          size="small" 
          color="#3498DB" 
          style={styles.loadingSpinner}
          accessible={true}
          accessibilityLabel="Payment processing indicator"
        />
      </View>
      
      <Text 
        style={styles.instruction}
        accessible={true}
        accessibilityLabel="Instructions to scan QR code with mobile device"
      >
        Use your mobile device to scan the QR code above
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 40,
    textAlign: 'center',
  },
  qrCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
    marginBottom: 40,
  },
  qrCode: {
    marginBottom: 24,
  },
  qrPlaceholder: {
    width: 200,
    height: 200,
    backgroundColor: '#2C3E50',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#BDC3C7',
  },
  qrText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  processingText: {
    fontSize: 18,
    color: '#2C3E50',
    marginBottom: 16,
    fontWeight: '600',
  },
  loadingSpinner: {
    marginTop: 8,
  },
  instruction: {
    fontSize: 16,
    color: '#6C757D',
    textAlign: 'center',
    lineHeight: 24,
  },
}); 
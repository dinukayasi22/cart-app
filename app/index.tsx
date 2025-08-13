import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
  const handleStartShopping = () => {
    router.push('/cart');
  };

  return (
    <LinearGradient
      colors={['#E8F4FD', '#D4E8F5']}
      style={styles.container}
      accessible={true}
      accessibilityRole="main"
      accessibilityLabel="Welcome screen"
    >
      <View style={styles.content}>
        <Text 
          style={styles.title}
          accessible={true}
          accessibilityRole="header"
          accessibilityLabel="Welcome title"
        >
          Welcome!
        </Text>
        <Text 
          style={styles.subtitle}
          accessible={true}
          accessibilityLabel="Ready to start shopping question"
        >
          Ready to start shopping?
        </Text>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={handleStartShopping}
          activeOpacity={0.8}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Start shopping button"
          accessibilityHint="Navigates to the shopping cart"
        >
          <Text style={styles.buttonText}>Start Shopping</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 24,
    color: '#7F8C8D',
    marginBottom: 60,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#3498DB',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12,
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.15)',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
}); 
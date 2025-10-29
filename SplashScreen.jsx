import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const SplashScreen = ({ navigation }) => {

  const handleNext = () => {
    // Example: navigate to another screen (replace 'Home' with your screen name)
    navigation.navigate('Login');
    console.log('Next button pressed');
  };

  return (
    <LinearGradient
      colors={['#ADD8E6', '#F5DEB3']}
      style={styles.container}
    >
      <View style={styles.content}>
        <FontAwesome name="shopping-cart" size={100} color="#000" />
        <Text style={styles.title}>PolyShopHubz</Text>
        <Text style={styles.subtitle}>Buy. Sell. Connect.</Text>
        <Text style={styles.subtitle}>Campus-Only.</Text>

        {/* Next Button */}
        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    marginTop: 5,
  },
  button: {
    backgroundColor: '#000',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 35,
  },
  buttonText: {
    color: '#ffffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

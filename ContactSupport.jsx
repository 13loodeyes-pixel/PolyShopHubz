import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const ContactSupport = ({ navigation }) => {

  const handleEmail = () => {
    const email = 'skullcool46@gmail.com'; // Replace with your support email
    const subject = 'Support Request';
    const body = 'Hello, I need help with...';
    
    Linking.openURL(`mailto:${email}?subject=${subject}&body=${body}`)
      .catch(() => {
        Alert.alert('Error', 'Could not open email app');
      });
  };

  const handlePhone = () => {
    const phoneNumber = '+601173137229'; // Replace with your support phone number
    
    Alert.alert(
      'Contact Support',
      `Call ${phoneNumber}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Call', 
          onPress: () => {
            Linking.openURL(`tel:${phoneNumber}`)
              .catch(() => {
                Alert.alert('Error', 'Could not make phone call');
              });
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Contact Support</Text>
        <Text style={styles.subtitle}>
          We're here to help! Choose how you'd like to reach us.
        </Text>

        {/* Email Button */}
        <TouchableOpacity style={styles.button} onPress={handleEmail}>
          <FontAwesome name="envelope" size={24} color="#003366" />
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonTitle}>Email Us</Text>
            <Text style={styles.buttonSubtitle}>skullcool46@gmail.com</Text>
          </View>
          <FontAwesome name="chevron-right" size={20} color="#ccc" />
        </TouchableOpacity>

        {/* Phone Button */}
        <TouchableOpacity style={styles.button} onPress={handlePhone}>
          <FontAwesome name="phone" size={24} color="#003366" />
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonTitle}>Call Us</Text>
            <Text style={styles.buttonSubtitle}>+601173137229</Text>
          </View>
          <FontAwesome name="chevron-right" size={20} color="#ccc" />
        </TouchableOpacity>

        {/* Back Button */}
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <FontAwesome name="arrow-left" size={20} color="#003366" />
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ContactSupport;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6F0FF',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#003366',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003366',
    marginBottom: 4,
  },
  buttonSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    padding: 15,
  },
  backButtonText: {
    fontSize: 16,
    color: '#003366',
    marginLeft: 10,
    fontWeight: '600',
  },
});
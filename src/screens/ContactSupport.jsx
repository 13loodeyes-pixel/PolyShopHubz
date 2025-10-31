import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const ContactSupport = ({ navigation }) => {

  const handleEmail = () => {
    const email = 'skullcool46@gmail.com';
    const subject = 'Support Request';
    const body = 'Hello, I need help with...';
    
    Linking.openURL(`mailto:${email}?subject=${subject}&body=${body}`)
      .catch(() => {
        Alert.alert('Error', 'Could not open email app');
      });
  };

  const handlePhone = () => {
    const phoneNumber = '+601173137229';
    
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
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Contact Support</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.subtitle}>
          We're here to help! Choose how you'd like to reach us.
        </Text>

        <TouchableOpacity style={styles.button} onPress={handleEmail}>
          <Icon name="email-outline" size={24} color="#007bff" style={styles.icon} />
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonTitle}>Email Us</Text>
            <Text style={styles.buttonSubtitle}>skullcool46@gmail.com</Text>
          </View>
          <Icon name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handlePhone}>
          <Icon name="phone-outline" size={24} color="#007bff" style={styles.icon} />
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonTitle}>Call Us</Text>
            <Text style={styles.buttonSubtitle}>+601173137229</Text>
          </View>
          <Icon name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ContactSupport;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginBottom: 40,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },
  icon: {
    marginRight: 20,
  },
  buttonTextContainer: {
    flex: 1,
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  buttonSubtitle: {
    fontSize: 14,
    color: '#888',
  },
});
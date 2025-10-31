import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { testFirestoreConnection } from '../services/firestoreService';
import auth from '@react-native-firebase/auth';

const FirestoreConnectionTest = () => {
  const [connectionStatus, setConnectionStatus] = useState('Testing...');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const runTest = async () => {
      setLoading(true);
      try {
        const user = auth().currentUser;
        if (!user) {
          setConnectionStatus('Error: Not logged in. Please log in to run this test.');
          setLoading(false);
          return;
        }
        const isConnected = await testFirestoreConnection();
        if (isConnected) {
          setConnectionStatus('✅ Firestore connection successful!');
        } else {
          setConnectionStatus('❌ Firestore connection failed. Check console for errors.');
        }
      } catch (error) {
        console.error('Firestore Connection Test Error:', error);
        setConnectionStatus(`❌ An unexpected error occurred: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    runTest();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Firestore Connection Test</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : (
        <Text style={styles.statusText}>{connectionStatus}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  statusText: {
    fontSize: 18,
    textAlign: 'center',
  },
});

export default FirestoreConnectionTest;
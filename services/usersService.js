// src/screens/TestUserServiceScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import {
  createOrUpdateUser,
  getUserProfile,
  updateUserProfile,
  addFavorite,
  removeFavorite,
  getUserFavorites,
  userExists,
} from './usersService';

const TestUserServiceScreen = () => {
  const [uid, setUid] = useState('');
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [favoriteProductId, setFavoriteProductId] = useState('');
  const [userData, setUserData] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const handleCreateOrUpdateUser = async () => {
    try {
      if (!uid || !email) {
        Alert.alert('Error', 'Please enter UID and Email.');
        return;
      }
      await createOrUpdateUser({
        uid,
        email,
        displayName,
        photoURL,
      });
      Alert.alert('Success', 'User created or updated successfully!');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', error.message);
    }
  };

  const handleCheckUserExists = async () => {
    try {
      const exists = await userExists(uid);
      Alert.alert('Check Result', exists ? '✅ User exists!' : '❌ User not found');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleFetchUser = async () => {
    try {
      const user = await getUserProfile(uid);
      setUserData(user);
      Alert.alert('User Loaded', user ? 'Profile loaded!' : 'User not found');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleUpdateUser = async () => {
    try {
      await updateUserProfile(uid, { displayName });
      Alert.alert('Updated', 'User profile updated successfully!');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleAddFavorite = async () => {
    try {
      await addFavorite(uid, favoriteProductId);
      Alert.alert('Success', 'Favorite added!');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleRemoveFavorite = async () => {
    try {
      await removeFavorite(uid, favoriteProductId);
      Alert.alert('Success', 'Favorite removed!');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleGetFavorites = async () => {
    try {
      const favs = await getUserFavorites(uid);
      setFavorites(favs);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🔥 Test Firestore User Service</Text>

      <TextInput
        style={styles.input}
        placeholder="User UID"
        value={uid}
        onChangeText={setUid}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Display Name"
        value={displayName}
        onChangeText={setDisplayName}
      />
      <TextInput
        style={styles.input}
        placeholder="Photo URL"
        value={photoURL}
        onChangeText={setPhotoURL}
      />

      <TouchableOpacity style={styles.btn} onPress={handleCreateOrUpdateUser}>
        <Text style={styles.btnText}>Create / Update User</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={handleCheckUserExists}>
        <Text style={styles.btnText}>Check if User Exists</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={handleFetchUser}>
        <Text style={styles.btnText}>Get User Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={handleUpdateUser}>
        <Text style={styles.btnText}>Update Display Name</Text>
      </TouchableOpacity>

      <View style={styles.divider} />

      <TextInput
        style={styles.input}
        placeholder="Favorite Product ID"
        value={favoriteProductId}
        onChangeText={setFavoriteProductId}
      />

      <TouchableOpacity style={styles.btn} onPress={handleAddFavorite}>
        <Text style={styles.btnText}>Add Favorite</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={handleRemoveFavorite}>
        <Text style={styles.btnText}>Remove Favorite</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={handleGetFavorites}>
        <Text style={styles.btnText}>Get Favorites</Text>
      </TouchableOpacity>

      {favorites.length > 0 && (
        <View style={styles.favContainer}>
          <Text style={styles.subHeader}>Favorites:</Text>
          {favorites.map((f) => (
            <Text key={f.id} style={styles.favItem}>
              • {f.id} — {f.name || '(no name)'}
            </Text>
          ))}
        </View>
      )}

      {userData && (
        <View style={styles.resultBox}>
          <Text style={styles.subHeader}>User Data:</Text>
          <Text style={styles.json}>{JSON.stringify(userData, null, 2)}</Text>
        </View>
      )}
    </ScrollView>
  );
};

export default TestUserServiceScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#121212',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  subHeader: {
    fontSize: 18,
    color: '#ffb300',
    marginVertical: 10,
  },
  input: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  btn: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  divider: {
    borderBottomColor: '#444',
    borderBottomWidth: 1,
    marginVertical: 20,
  },
  resultBox: {
    marginTop: 20,
    backgroundColor: '#1e1e1e',
    padding: 10,
    borderRadius: 8,
  },
  json: {
    color: '#ccc',
    fontSize: 12,
  },
  favContainer: {
    marginTop: 10,
  },
  favItem: {
    color: '#ddd',
    fontSize: 14,
  },
});
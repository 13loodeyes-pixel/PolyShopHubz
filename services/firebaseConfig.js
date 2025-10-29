// src/services/firebaseConfig.js
import firestore from '@react-native-firebase/firestore';
import authModule from '@react-native-firebase/auth';
import storage from '@react-native-firebase/storage';

// React Native Firebase reads config from google-services.json (Android) 
// and GoogleService-Info.plist (iOS)

export const db = firestore();
export const auth = authModule();
export const storageService = storage();
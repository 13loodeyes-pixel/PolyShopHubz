// services/firebaseConfig.js
import firebase from '@react-native-firebase/app';
import '@react-native-firebase/auth';
import '@react-native-firebase/firestore';
import '@react-native-firebase/storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBm1XrIOuCxU63rASYs6CSMg-6y52gcGxI",
  authDomain: "polyshophubz-3b334.firebaseapp.com",
  projectId: "polyshophubz-3b334",
  storageBucket: "polyshophubz-3b334.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "1:29607398431:android:e0f75904c96194631fd92a",
  measurementId: "YOUR_MEASUREMENT_ID"
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export const auth = firebase.auth();
export const db = firebase.firestore();
export const storage = firebase.storage();
export default firebase;2
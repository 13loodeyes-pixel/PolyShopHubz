// src/services/usersService.js
import { db } from './firebaseConfig';

// Create or update user profile
export const createOrUpdateUser = async (user) => {
  try {
    await db.collection('users').doc(user.uid).set(
      {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || '',
        photoURL: user.photoURL || '',
        phoneNumber: user.phoneNumber || '',
        loginMethod: user.loginMethod || 'email',
        lastLogin: new Date(),
        createdAt: user.createdAt || new Date(),
      },
      { merge: true } // prevents overwriting old fields
    );
  } catch (error) {
    console.error('Error creating/updating user:', error);
    throw error;
  }
};

// Get user profile
export const getUserProfile = async (uid) => {
  try {
    const doc = await db.collection('users').doc(uid).get();
    if (doc.exists) {
      return { id: doc.id, ...doc.data() };
    }
    return null;
  } catch (error) {
    console.error('Error fetching user profile:', error);
    throw error;
  }
};

// Update user profile
export const updateUserProfile = async (uid, updates) => {
  try {
    await db.collection('users').doc(uid).update({
      ...updates,
      updatedAt: new Date()
    });
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};

// Get multiple users (for chat, etc.)
export const getUsers = async (userIds) => {
  try {
    if (!userIds || userIds.length === 0) return [];
    
    const usersPromises = userIds.map(uid => 
      db.collection('users').doc(uid).get()
    );
    
    const userDocs = await Promise.all(usersPromises);
    return userDocs
      .filter(doc => doc.exists)
      .map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

// Check if user exists
export const userExists = async (uid) => {
  try {
    const doc = await db.collection('users').doc(uid).get();
    return doc.exists;
  } catch (error) {
    console.error('Error checking user existence:', error);
    throw error;
  }
};

// Add user's favorite product
export const addFavorite = async (uid, productId) => {
  try {
    const userRef = db.collection('users').doc(uid);
    const doc = await userRef.get();
    
    if (doc.exists) {
      const favorites = doc.data().favorites || [];
      if (!favorites.includes(productId)) {
        await userRef.update({
          favorites: [...favorites, productId]
        });
      }
    }
  } catch (error) {
    console.error('Error adding favorite:', error);
    throw error;
  }
};

// Remove user's favorite product
export const removeFavorite = async (uid, productId) => {
  try {
    const userRef = db.collection('users').doc(uid);
    const doc = await userRef.get();
    
    if (doc.exists) {
      const favorites = doc.data().favorites || [];
      await userRef.update({
        favorites: favorites.filter(id => id !== productId)
      });
    }
  } catch (error) {
    console.error('Error removing favorite:', error);
    throw error;
  }
};

// Get user's favorite products
export const getUserFavorites = async (uid) => {
  try {
    const userDoc = await db.collection('users').doc(uid).get();
    if (userDoc.exists) {
      const favorites = userDoc.data().favorites || [];
      if (favorites.length === 0) return [];
      
      // Fetch all favorite products
      const productPromises = favorites.map(productId =>
        db.collection('products').doc(productId).get()
      );
      
      const productDocs = await Promise.all(productPromises);
      return productDocs
        .filter(doc => doc.exists)
        .map(doc => ({ id: doc.id, ...doc.data() }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching favorites:', error);
    throw error;
  }
};
// services/firestoreService.js - USING REACT NATIVE FIREBASE (v8)
import firestore from '@react-native-firebase/firestore';

// ✅ TEST CONNECTION - RN FIREBASE v8
export const testFirestoreConnection = async () => {
  try {
    console.log('🔄 Testing Firestore connection (RN Firebase v8)...');
    const testRef = await firestore()
      .collection('testConnection')
      .add({
        message: 'Test connection',
        timestamp: firestore.FieldValue.serverTimestamp(), // Use firestore.FieldValue
      });
    console.log('✅ Firestore connected! Doc ID:', testRef.id);
    
    // Clean up test document
    await testRef.delete();
    return true;
  } catch (error) {
    console.error('❌ Firestore connection failed:', error);
    return false;
  }
};

// ✅ CREATE PRODUCT - RN FIREBASE v8
export const createProduct = async (productData) => {
  try {
    console.log('🔄 Creating product...');
    const dataWithTimestamp = {
      ...productData,
      createdAt: firestore.FieldValue.serverTimestamp(), // Use firestore.FieldValue
      updatedAt: firestore.FieldValue.serverTimestamp(),
    };
    
    const docRef = await firestore()
      .collection('products')
      .add(dataWithTimestamp);
      
    console.log('✅ Product created with ID:', docRef.id);
    return { 
      success: true, 
      docId: docRef.id, 
      data: { id: docRef.id, ...dataWithTimestamp } 
    };
  } catch (error) {
    console.error('❌ Create error:', error);
    throw error;
  }
};

// ✅ GET PRODUCTS - RN FIREBASE v8
export const getProducts = async () => {
  try {
    const snapshot = await firestore()
      .collection('products')
      .orderBy('createdAt', 'desc')
      .get();
    
    const products = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    return products;
  } catch (error) {
    console.error('❌ Get products error:', error);
    throw error;
  }
};
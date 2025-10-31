// services/firestoreService.js - REACT NATIVE FIREBASE VERSION
import firestore from '@react-native-firebase/firestore';

// ✅ TEST CONNECTION - RN FIREBASE
export const testFirestoreConnection = async () => {
  try {
    console.log('🔄 Testing React Native Firestore connection...');
    
    const testRef = await firestore()
      .collection('testConnection')
      .add({
        message: 'Test connection from React Native',
        timestamp: firestore.FieldValue.serverTimestamp(),
      });
      
    console.log('✅ React Native Firestore connected! Doc ID:', testRef.id);
    
    // Optional: Clean up test document
    await testRef.delete();
    
    return true;
  } catch (error) {
    console.error('❌ RN Firestore connection failed:', error.code, error.message);
    
    // Specific error handling
    if (error.code === 'permission-denied') {
      console.error('💡 Check Firestore security rules!');
    } else if (error.code === 'unavailable') {
      console.error('💡 Check internet connection!');
    }
    
    return false;
  }
};

// ✅ CREATE PRODUCT - RN FIREBASE
export const createProduct = async (productData) => {
  try {
    console.log('🔄 Creating product with React Native Firebase...');
    
    const dataWithTimestamp = {
      ...productData,
      title_lowercase: productData.title.toLowerCase(),
      createdAt: firestore.FieldValue.serverTimestamp(),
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
    console.error('❌ Create product error:', error.code, error.message);
    throw error;
  }
};

// ✅ GET PRODUCTS - RN FIREBASE
export const getProducts = async (lastVisible = null) => {
  try {
    let query = firestore()
      .collection('products')
      .orderBy('createdAt', 'desc')
      .limit(10); // Limit to 10 products per page

    if (lastVisible) {
      query = query.startAfter(lastVisible);
    }

    const snapshot = await query.get();

    const products = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    const newLastVisible = snapshot.docs[snapshot.docs.length - 1];
    
    console.log(`✅ Retrieved ${products.length} products`);
    return { products, lastVisible: newLastVisible };
  } catch (error) {
    console.error('❌ Get products error:', error);
    throw error;
  }
};

// ✅ GET PRODUCT BY ID - RN FIREBASE
export const getProductById = async (productId) => {
  try {
    const doc = await firestore()
      .collection('products')
      .doc(productId)
      .get();
    
    if (doc.exists) {
      return { id: doc.id, ...doc.data() };
    } else {
      throw new Error('Product not found');
    }
  } catch (error) {
    console.error('❌ Get product by ID error:', error);
    throw error;
  }
};

// ✅ SEARCH PRODUCTS - RN FIREBASE
export const searchProducts = async (searchText) => {
  try {
    console.log('🔄 Searching products with React Native Firebase...');
    let query = firestore().collection('products');

    if (searchText) {
      const lowercasedSearchText = searchText.toLowerCase();
      query = query
        .where('title_lowercase', '>=', lowercasedSearchText)
        .where('title_lowercase', '<=', lowercasedSearchText + '\uf8ff');
    }

    const snapshot = await query.get();

    const products = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    console.log(`✅ Found ${products.length} products for search term: ${searchText}`);
    return products;
  } catch (error) {
    console.error('❌ Search products error:', error);
    throw error;
  }
};

// ✅ GET PRODUCTS BY CATEGORY - RN FIREBASE
export const getProductsByCategory = async (category) => {
  try {
    console.log(`🔄 Fetching products for category: ${category}...`);
    const snapshot = await firestore()
      .collection('products')
      .where('category', '==', category)
      .get();

    const products = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    console.log(`✅ Found ${products.length} products in category: ${category}`);
    return products;
  } catch (error) {
    console.error('❌ Get products by category error:', error);
    throw error;
  }
};
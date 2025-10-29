// src/services/productsService.js
import { db, storageService } from './firebaseConfig';

// 🔹 Upload image to Firebase Storage
export const uploadImageAsync = async (uri, folder = 'products') => {
  try {
    const filename = uri.substring(uri.lastIndexOf('/') + 1);
    const timestamp = Date.now();
    const path = `${folder}/${timestamp}_${filename}`;
    
    const reference = storageService.ref(path);
    await reference.putFile(uri);
    
    const url = await reference.getDownloadURL();
    return url;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
};

// 🔹 Delete image from Firebase Storage
export const deleteImage = async (imageUrl) => {
  try {
    const reference = storageService.refFromURL(imageUrl);
    await reference.delete();
  } catch (error) {
    console.error('Error deleting image:', error);
    throw error;
  }
};

// 🔹 Add a new product
export const addProduct = async (productData) => {
  try {
    const docRef = await db.collection('products').add({
      ...productData,
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'active'
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding product:', error);
    throw error;
  }
};

// 🔹 Fetch all active products
export const getAllProducts = async () => {
  try {
    const snapshot = await db
      .collection('products')
      .where('status', '==', 'active')
      .orderBy('createdAt', 'desc')
      .get();
    
    return snapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

// 🔹 Get single product
export const getProduct = async (productId) => {
  try {
    const doc = await db.collection('products').doc(productId).get();
    if (doc.exists) {
      return { id: doc.id, ...doc.data() };
    }
    return null;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};

// 🔹 Update product (e.g., mark as sold)
export const updateProduct = async (productId, updatedData) => {
  try {
    await db.collection('products').doc(productId).update({
      ...updatedData,
      updatedAt: new Date()
    });
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
};

// 🔹 Delete product
export const deleteProduct = async (productId) => {
  try {
    // Get product to delete images
    const product = await getProduct(productId);
    
    if (product) {
      // Delete all product images
      if (product.photos && product.photos.length > 0) {
        for (const photoUrl of product.photos) {
          try {
            await deleteImage(photoUrl);
          } catch (error) {
            console.error('Error deleting photo:', error);
          }
        }
      }
      
      // Delete QR code image if exists
      if (product.paymentQRCode) {
        try {
          await deleteImage(product.paymentQRCode);
        } catch (error) {
          console.error('Error deleting QR code:', error);
        }
      }
    }
    
    // Delete product document
    await db.collection('products').doc(productId).delete();
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
};

// 🔹 Get products by seller
export const getProductsBySeller = async (sellerId) => {
  try {
    const snapshot = await db
      .collection('products')
      .where('sellerId', '==', sellerId)
      .orderBy('createdAt', 'desc')
      .get();
    
    return snapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    }));
  } catch (error) {
    console.error('Error fetching seller products:', error);
    throw error;
  }
};

// 🔹 Get products by category
export const getProductsByCategory = async (category) => {
  try {
    const snapshot = await db
      .collection('products')
      .where('category', '==', category)
      .where('status', '==', 'active')
      .orderBy('createdAt', 'desc')
      .get();
    
    return snapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    }));
  } catch (error) {
    console.error('Error fetching products by category:', error);
    throw error;
  }
};

// 🔹 Search products
export const searchProducts = async (searchTerm) => {
  try {
    const snapshot = await db
      .collection('products')
      .where('status', '==', 'active')
      .get();
    
    // Client-side filtering (Firestore doesn't have full-text search)
    return snapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(product => 
        product.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category?.toLowerCase().includes(searchTerm.toLowerCase())
      );
  } catch (error) {
    console.error('Error searching products:', error);
    throw error;
  }
};

// 🔹 Increment product views
export const incrementViews = async (productId) => {
  try {
    const productRef = db.collection('products').doc(productId);
    const doc = await productRef.get();
    
    if (doc.exists) {
      const currentViews = doc.data().views || 0;
      await productRef.update({
        views: currentViews + 1
      });
    }
  } catch (error) {
    console.error('Error incrementing views:', error);
    throw error;
  }
};

// 🔹 Toggle like on product
export const toggleLike = async (productId, userId) => {
  try {
    const productRef = db.collection('products').doc(productId);
    const doc = await productRef.get();
    
    if (doc.exists) {
      const currentLikes = doc.data().likes || 0;
      const likedBy = doc.data().likedBy || [];
      
      const hasLiked = likedBy.includes(userId);
      
      await productRef.update({
        likes: hasLiked ? currentLikes - 1 : currentLikes + 1,
        likedBy: hasLiked 
          ? likedBy.filter(id => id !== userId)
          : [...likedBy, userId]
      });
      
      return !hasLiked; // Return new like status
    }
  } catch (error) {
    console.error('Error toggling like:', error);
    throw error;
  }
};

// 🔹 Mark product as sold
export const markAsSold = async (productId) => {
  try {
    await updateProduct(productId, {
      status: 'sold',
      soldAt: new Date()
    });
  } catch (error) {
    console.error('Error marking as sold:', error);
    throw error;
  }
};
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import auth from '@react-native-firebase/auth';

import { uploadMultipleImages, uploadImage } from '../../services/storageService';
import { createProduct, testFirestoreConnection } from '../../services/firestoreService';

const Sell = () => {
  const [photos, setPhotos] = useState([]);
  const [qrImage, setQrImage] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState('new');
  const [uploading, setUploading] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  // ✅ TEST FIRESTORE CONNECTION
  useEffect(() => {
    testFirestoreConnection();
  }, []);

  const categories = [
    'Electronics',
    'Fashion',
    'Home & Garden',
    'Sports',
    'Books',
    'Toys & Games',
    'Automotive',
    'QR Payment',
    'Other',
    'Groceries',
    'Accessories',
    'Health & Beauty',
    'Pet Supplies',
    'Furniture',
    'Collectibles',
  ];

  const validateForm = () => {
    if (!title.trim()) {
      Alert.alert('Missing Title', 'Please enter a product title.');
      return false;
    }
    if (!price || parseFloat(price) <= 0) {
      Alert.alert('Invalid Price', 'Please enter a valid price (e.g., 99.99).');
      return false;
    }
    if (!/^\d+(\.\d{1,2})?$/.test(price)) {
      Alert.alert('Invalid Format', 'Price must be in format: 99.99 (max 2 decimal places).');
      return false;
    }
    if (!category) {
      Alert.alert('Missing Category', 'Please select a category.');
      return false;
    }
    if (photos.length === 0) {
      Alert.alert('No Photos', 'Please add at least one product photo.');
      return false;
    }
    return true;
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory('');
    setPrice('');
    setCondition('new');
    setPhotos([]);
    setQrImage(null);
  };

  const handleUploadPhoto = async () => {
    if (photos.length >= 5) {
      Alert.alert('Limit Reached', 'You can upload up to 5 photos only.');
      return;
    }

    const options = { mediaType: 'photo', quality: 0.7 };
    launchImageLibrary(options, (response) => {
      if (response.didCancel) return;
      if (response.errorMessage) {
        Alert.alert('Error', response.errorMessage);
        return;
      }
      if (response.assets && response.assets.length > 0) {
        setPhotos([...photos, response.assets[0].uri]);
      }
    });
  };

  const handleUploadQR = async () => {
    const options = { mediaType: 'photo', quality: 0.7 };
    launchImageLibrary(options, (response) => {
      if (response.didCancel) return;
      if (response.errorMessage) {
        Alert.alert('Error', response.errorMessage);
        return;
      }
      if (response.assets && response.assets.length > 0) {
        setQrImage(response.assets[0].uri);
      }
    });
  };

  const removePhoto = (index) => setPhotos(photos.filter((_, i) => i !== index));
  const removeQR = () => setQrImage(null);

  const handlePost = async () => {
    if (!validateForm()) return;

    try {
      setUploading(true);

      const user = auth().currentUser;
      if (!user) {
        Alert.alert('Error', 'You must be logged in to post a product.');
        setUploading(false);
        return;
      }

      // Upload photos using service
      const uploadedPhotos = await uploadMultipleImages(photos, 'products');

      // Upload QR if exists
      let qrUrl = null;
      if (qrImage) {
        qrUrl = await uploadImage(qrImage, 'qrcodes');
      }

      // Prepare product data
      const productData = {
        title: title.trim(),
        description: description.trim(),
        category,
        condition,
        price: parseFloat(price),
        photos: uploadedPhotos,
        paymentQRCode: qrUrl || null,
        sellerName: user.displayName || 'Guest Seller',
        sellerEmail: user.email,
        userId: user.uid,
        currency: 'RM',
        views: 0,
        likes: 0,
        likedBy: [],
      };

      // Save to Firestore
      const result = await createProduct(productData);
      console.log('✅ Product posted with ID:', result.docId);
      Alert.alert('Success 🎉', 'Product uploaded successfully!');
      resetForm();

    } catch (error) {
      console.error('❌ Post error:', error);
      Alert.alert('Error', error.message || 'Failed to post product.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      

      {/* Photos Section */}
      <View style={styles.section}>
        <Text style={styles.label}>Photos *</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={styles.uploadBox}
            onPress={handleUploadPhoto}
            disabled={uploading}
          >
            <Text style={styles.uploadText}>📷</Text>
            <Text style={styles.uploadSubtext}>{photos.length}/5</Text>
          </TouchableOpacity>
          {photos.map((photo, i) => (
            <View key={i} style={styles.photoContainer}>
              <Image source={{ uri: photo }} style={styles.photo} />
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removePhoto(i)}
              >
                <Text style={styles.removeText}>×</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* QR Image Section */}
      <View style={styles.section}>
        <Text style={styles.label}>Payment QR Code</Text>
        {qrImage ? (
          <View style={styles.qrContainer}>
            <Image source={{ uri: qrImage }} style={styles.qrImage} />
            <TouchableOpacity style={styles.removeButton} onPress={removeQR}>
              <Text style={styles.removeText}>×</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.uploadBox}
            onPress={handleUploadQR}
            disabled={uploading}
          >
            <Text style={styles.uploadText}>💳</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Title Section */}
      <View style={styles.section}>
        <Text style={styles.label}>Title *</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. iPhone 13"
          placeholderTextColor="#9ca3af"
        />
      </View>

      {/* Description Section */}
      <View style={styles.section}>
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.descriptionInput]}
          multiline
          value={description}
          onChangeText={setDescription}
          placeholder="Describe your product..."
          placeholderTextColor="#9ca3af"
        />
      </View>

      {/* Category Section */}
      <View style={styles.section}>
        <Text style={styles.label}>Category *</Text>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setShowCategoryDropdown(!showCategoryDropdown)}
        >
          <Text
            style={[styles.dropdownText, !category && styles.placeholderText]}
          >
            {category || 'Select Category'}
          </Text>
          <Text>▼</Text>
        </TouchableOpacity>

        {showCategoryDropdown && (
          <View style={styles.dropdownMenuWrapper}>
            <ScrollView
              style={styles.dropdownScroll}
              nestedScrollEnabled
              showsVerticalScrollIndicator
            >
              {categories.map((cat, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setCategory(cat);
                    setShowCategoryDropdown(false);
                  }}
                >
                  <Text
                    style={[
                      styles.dropdownText,
                      category === cat && styles.selectedCategory,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
      </View>

      {/* Condition Section */}
      <View style={styles.section}>
        <Text style={styles.label}>Condition *</Text>
        <View style={styles.radioGroup}>
          <TouchableOpacity onPress={() => setCondition('new')}>
            <Text
              style={
                condition === 'new' ? styles.radioSelected : styles.radio
              }
            >
              ● New
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setCondition('used')}>
            <Text
              style={
                condition === 'used' ? styles.radioSelected : styles.radio
              }
            >
              ● Used
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Price Section */}
      <View style={styles.section}>
        <Text style={styles.label}>Price (RM) *</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
          placeholder="0.00"
          placeholderTextColor="#9ca3af"
        />
      </View>

      {/* Post Button */}
      <TouchableOpacity
        style={styles.postButton}
        onPress={handlePost}
        disabled={uploading}
      >
        {uploading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.postButtonText}>Post Product</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  section: { marginBottom: 20 },
  label: { fontSize: 16, fontWeight: '500', marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    color: '#111827',
  },
  descriptionInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  uploadBox: {
    width: 80,
    height: 80,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  uploadText: { fontSize: 24 },
  uploadSubtext: { fontSize: 12, color: '#6b7280' },
  photoContainer: { position: 'relative', marginRight: 10 },
  photo: { width: 80, height: 80, borderRadius: 8 },
  removeButton: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeText: { color: '#fff', fontWeight: 'bold' },
  qrContainer: { width: 100, height: 100, position: 'relative' },
  qrImage: { width: '100%', height: '100%', borderRadius: 8 },
  dropdown: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dropdownText: { fontSize: 16, color: '#111827' },
  placeholderText: { color: '#9ca3af' },
  dropdownMenuWrapper: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    maxHeight: 200,
    marginTop: 5,
    backgroundColor: '#fff',
  },
  dropdownScroll: { paddingVertical: 5 },
  dropdownItem: { padding: 10 },
  selectedCategory: { fontWeight: 'bold', color: '#2563eb' },
  radioGroup: { flexDirection: 'row', gap: 20 },
  radio: { fontSize: 16, color: '#111827', marginRight: 20 },
  radioSelected: { fontSize: 16, color: '#2563eb', fontWeight: 'bold' },
  postButton: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  postButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

export default Sell;

// Sell.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  ActivityIndicator,
  Alert
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import { addProduct, uploadImageAsync } from './services/productsService';
import { auth } from './services/firebaseConfig';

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

  const categories = [
    'Electronics',
    'Fashion',
    'Home & Garden',
    'Sports',
    'Books',
    'Toys & Games',
    'Automotive',
    'QR Payment',
    'Other'
  ];

  // Pick product photos
  const handleUploadPhoto = async () => {
    if (photos.length >= 5) {
      Alert.alert('Limit Reached', 'You can upload up to 5 photos only.');
      return;
    }

    const options = {
      mediaType: 'photo',
      includeBase64: false,
      maxWidth: 800,
      maxHeight: 800,
      quality: 0.8,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.error('ImagePicker Error:', response.errorMessage);
        Alert.alert('Error', 'Failed to pick image');
      } else if (response.assets && response.assets.length > 0) {
        setPhotos([...photos, response.assets[0].uri]);
      }
    });
  };

  // Pick QR image
  const handleUploadQR = async () => {
    const options = {
      mediaType: 'photo',
      includeBase64: false,
      maxWidth: 800,
      maxHeight: 800,
      quality: 0.8,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.error('ImagePicker Error:', response.errorMessage);
        Alert.alert('Error', 'Failed to pick QR image');
      } else if (response.assets && response.assets.length > 0) {
        setQrImage(response.assets[0].uri);
      }
    });
  };

  const removePhoto = (index) => setPhotos(photos.filter((_, i) => i !== index));
  const removeQR = () => setQrImage(null);

  const validateForm = () => {
    if (!title.trim()) {
      Alert.alert('Missing Title', 'Please enter a product title.');
      return false;
    }
    if (!price || parseFloat(price) <= 0) {
      Alert.alert('Invalid Price', 'Please enter a valid price.');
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

  const handlePost = async () => {
    if (!validateForm()) return;

    if (!auth.currentUser) {
      Alert.alert('Not Logged In', 'Please log in to post a product.');
      return;
    }

    try {
      setUploading(true);
      const uploadedPhotos = [];

      for (let i = 0; i < photos.length; i++) {
        try {
          const url = await uploadImageAsync(photos[i], 'products');
          uploadedPhotos.push(url);
        } catch (error) {
          console.error(`Error uploading photo ${i}:`, error);
          throw new Error(`Failed to upload photo ${i + 1}`);
        }
      }

      let qrUrl = null;
      if (qrImage) {
        try {
          qrUrl = await uploadImageAsync(qrImage, 'qrcodes');
        } catch (error) {
          console.error('Error uploading QR code:', error);
        }
      }

      const productData = {
        title: title.trim(),
        description: description.trim(),
        category,
        condition,
        price: parseFloat(price),
        photos: uploadedPhotos,
        paymentQRCode: qrUrl,
        sellerId: auth.currentUser.uid,
        sellerName: auth.currentUser.displayName || 'Unknown Seller',
        sellerEmail: auth.currentUser.email || '',
        sellerPhoto: auth.currentUser.photoURL || '',
        location: 'Johor Bahru, Malaysia',
        currency: 'RM',
        views: 0,
        likes: 0,
        likedBy: [],
      };

      const productId = await addProduct(productData);

      Alert.alert('Success! 🎉', 'Your product has been posted successfully!', [
        { text: 'OK', onPress: resetForm },
      ]);

      console.log('Product posted with ID:', productId);
    } catch (error) {
      console.error('Error posting product:', error);
      Alert.alert('Error', error.message || 'Something went wrong while posting your product.');
    } finally {
      setUploading(false);
    }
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

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Sell Product</Text>

      {/* Photos */}
      <View style={styles.section}>
        <Text style={styles.label}>Photos *</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity style={styles.uploadBox} onPress={handleUploadPhoto} disabled={uploading}>
            <Text style={styles.uploadText}></Text>
            <Text style={styles.uploadSubtext}>{photos.length}/5</Text>
          </TouchableOpacity>
          {photos.map((photo, i) => (
            <View key={i} style={styles.photoContainer}>
              <Image source={{ uri: photo }} style={styles.photo} />
              <TouchableOpacity style={styles.removeButton} onPress={() => removePhoto(i)} disabled={uploading}>
                <Text style={styles.removeText}>×</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* QR Image */}
      <View style={styles.section}>
        <Text style={styles.label}>Payment QR Code (Optional)</Text>
        {qrImage ? (
          <View style={styles.qrContainer}>
            <Image source={{ uri: qrImage }} style={styles.qrImage} />
            <TouchableOpacity style={styles.removeButton} onPress={removeQR} disabled={uploading}>
              <Text style={styles.removeText}>×</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.uploadBox} onPress={handleUploadQR} disabled={uploading}>
            <Text style={styles.uploadText}></Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Form Fields */}
      <View style={styles.section}>
        <Text style={styles.label}>Title *</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. iPhone 13 Pro Max"
          editable={!uploading}
          maxLength={100}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
          multiline
          value={description}
          onChangeText={setDescription}
          placeholder="Describe your product..."
          editable={!uploading}
          maxLength={500}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Category *</Text>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => !uploading && setShowCategoryDropdown(!showCategoryDropdown)}
          disabled={uploading}
        >
          <Text style={[styles.dropdownText, !category && { color: '#9ca3af' }]}>
            {category || 'Select Category'}
          </Text>
          <Text>▼</Text>
        </TouchableOpacity>

        {showCategoryDropdown && (
          <View style={styles.dropdownMenu}>
            {categories.map((cat, index) => (
              <TouchableOpacity
                key={index}
                style={styles.dropdownItem}
                onPress={() => {
                  setCategory(cat);
                  setShowCategoryDropdown(false);
                }}
              >
                <Text style={category === cat && styles.selectedCategory}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Condition *</Text>
        <View style={styles.radioGroup}>
          <TouchableOpacity onPress={() => !uploading && setCondition('new')} disabled={uploading}>
            <Text style={condition === 'new' ? styles.radioSelected : styles.radio}>● New</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => !uploading && setCondition('used')} disabled={uploading}>
            <Text style={condition === 'used' ? styles.radioSelected : styles.radio}>● Used</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Price (RM) *</Text>
        <TextInput
          style={styles.input}
          keyboardType="decimal-pad"
          value={price}
          onChangeText={setPrice}
          placeholder="0.00"
          editable={!uploading}
        />
      </View>

      <TouchableOpacity
        style={[styles.postButton, uploading && styles.postButtonDisabled]}
        onPress={handlePost}
        disabled={uploading}
      >
        {uploading ? (
          <View style={styles.uploadingContainer}>
            <ActivityIndicator color="#fff" />
            <Text style={styles.postButtonText}> Posting...</Text>
          </View>
        ) : (
          <Text style={styles.postButtonText}>Post Product</Text>
        )}
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb', padding: 16 },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20, color: '#1e3a5f' },
  section: { marginBottom: 20 },
  label: { fontWeight: '600', marginBottom: 8, fontSize: 16, color: '#374151' },
  uploadBox: {
    width: 140,
    height: 140,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#6366f1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    backgroundColor: '#f8f9ff',
  },
  uploadText: { fontSize: 32, marginBottom: 8 },
  uploadSubtext: { fontSize: 14, color: '#6366f1', fontWeight: '600' },
  photoContainer: { position: 'relative', marginRight: 12 },
  photo: { width: 140, height: 140, borderRadius: 12, backgroundColor: '#e5e7eb' },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#ef4444',
    borderRadius: 15,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  removeText: { color: '#fff', fontWeight: 'bold', fontSize: 20 },
  qrImage: { width: 200, height: 200, borderRadius: 12, backgroundColor: '#e5e7eb' },
  qrContainer: { alignItems: 'center', justifyContent: 'center', position: 'relative' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 10, padding: 12, fontSize: 16 },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  dropdownText: { fontSize: 16, color: '#374151' },
  dropdownMenu: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
    marginTop: 4,
    maxHeight: 200,
  },
  dropdownItem: { padding: 14, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  selectedCategory: { color: '#6366f1', fontWeight: '600' },
  radioGroup: { flexDirection: 'row', gap: 30 },
  radio: { color: '#6b7280', fontSize: 16 },
  radioSelected: { color: '#6366f1', fontWeight: 'bold', fontSize: 16 },
  postButton: {
    backgroundColor: '#1e3a5f',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    elevation: 5,
  },
  postButtonDisabled: { backgroundColor: '#9ca3af' },
  postButtonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  uploadingContainer: { flexDirection: 'row', alignItems: 'center' },
});

export default Sell;

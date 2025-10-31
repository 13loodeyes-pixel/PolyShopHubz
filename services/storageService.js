import storage from '@react-native-firebase/storage';

export const uploadImage = async (uri, folder) => {
  try {
    const filename = `${folder}/${Date.now()}_${Math.random()
      .toString(36)
      .slice(2)}.jpg`;
    const reference = storage().ref(filename);

    const response = await fetch(uri);
    const blob = await response.blob();

    console.log(`📤 Uploading to ${folder}...`);
    await reference.put(blob);
    
    const downloadUrl = await reference.getDownloadURL();
    console.log(`✅ Upload successful: ${folder}`);
    
    return downloadUrl;
  } catch (error) {
    console.error(`❌ Storage error (${folder}):`, error.code, error.message);
    throw error;
  }
};

export const uploadMultipleImages = async (uris, folder) => {
  try {
    const uploadPromises = uris.map(uri => uploadImage(uri, folder));
    const urls = await Promise.all(uploadPromises);
    console.log(`✅ Uploaded ${urls.length} images to ${folder}`);
    return urls;
  } catch (error) {
    console.error(`❌ Multiple upload error:`, error.message);
    throw error;
  }
};

export const deleteImage = async (downloadUrl) => {
  try {
    const reference = storage().refFromURL(downloadUrl);
    await reference.delete();
    console.log('✅ Image deleted successfully');
    return true;
  } catch (error) {
    console.error('❌ Delete error:', error.code, error.message);
    throw error;
  }
};
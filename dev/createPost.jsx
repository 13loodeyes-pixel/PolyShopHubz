import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import firestore from '@react-native-firebase/firestore'; 

// --- Firestore POST Function (Re-defined for completeness) ---

// Reference to your 'posts' collection
const postsCollection = firestore().collection('posts');

/**
 * Saves a new post object to the 'posts' collection in Firestore.
 */
const createPost = async (postData) => {
  if (!postData.title || !postData.content) {
    throw new Error("Title and content are required.");
  }
  
  try {
    const newDocRef = await postsCollection.add({
      ...postData,
      createdAt: firestore.FieldValue.serverTimestamp(), // Add server timestamp
    });
    return newDocRef.id;

  } catch (error) {
    console.error('Error adding post: ', error);
    throw new Error('Failed to create post: ' + error.message);
  }
};

// --- React Native Component ---

const TestPostScreen = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultId, setResultId] = useState(null);

  const handlePostData = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Error', 'Please enter both a title and content.');
      return;
    }

    setLoading(true);
    setResultId(null);

    const newPostData = {
      title: title.trim(),
      content: content.trim(),
      author: 'TestUser123', // Example static data
    };

    try {
      // **1. Call the POST function**
      const newPostId = await createPost(newPostData);
      
      // **2. Handle Success**
      setResultId(newPostId);
      Alert.alert('Success! 🎉', `Post created with ID: ${newPostId}`);
      
      // Clear inputs
      setTitle('');
      setContent('');
      
    } catch (error) {
      // **3. Handle Error**
      Alert.alert('Post Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Test Firestore POST Function</Text>
      
      {/* Title Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter Post Title"
        value={title}
        onChangeText={setTitle}
        editable={!loading}
      />
      
      {/* Content Input */}
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Enter Post Content"
        value={content}
        onChangeText={setContent}
        multiline
        numberOfLines={4}
        editable={!loading}
      />
      
      {/* Submit Button */}
      <Button
        title={loading ? 'Posting...' : 'POST Data to Firestore'}
        onPress={handlePostData}
        disabled={loading}
      />

      {/* Loading Indicator */}
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color="#007AFF" />
          <Text style={styles.loadingText}>Saving to database...</Text>
        </View>
      )}

      {/* Result Display */}
      {resultId && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>✅ Successfully Posted!</Text>
          <Text>Document ID: **{resultId}**</Text>
          <Text style={styles.checkConsoleText}>Check your Firebase Console to verify.</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  loadingText: {
    marginLeft: 10,
    color: '#007AFF',
  },
  resultBox: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#e6ffe6',
    borderWidth: 1,
    borderColor: '#00cc00',
    borderRadius: 5,
  },
  resultText: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
    color: '#00cc00',
  },
  checkConsoleText: {
    marginTop: 5,
    fontSize: 12,
    fontStyle: 'italic',
  }
});

export default TestPostScreen;
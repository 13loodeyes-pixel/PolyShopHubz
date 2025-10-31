import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const SavedItems = () => {
  const [savedItems, setSavedItems] = useState([
    { id: 1, title: 'Gaming Monitor 144Hz', price: 450, location: 'KL', seller: 'Tech World', photos: ['https://via.placeholder.com/150'], saved: true },
    { id: 2, title: 'Mechanical Keyboard', price: 200, location: 'Selangor', seller: 'Peripherals Plus', photos: ['https://via.placeholder.com/150'], saved: true },
    { id: 3, title: 'Wireless Mouse', price: 80, location: 'Johor Bahru', seller: 'Gadget Store', photos: ['https://via.placeholder.com/150'], saved: true },
  ]);

  const removeSaved = (id) => {
    setSavedItems(savedItems.filter(item => item.id !== id));
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.photos[0] }} style={styles.productImage} />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.price}>RM{item.price.toFixed(2)}</Text>
      </View>
      <TouchableOpacity style={styles.heartButton} onPress={() => removeSaved(item.id)}>
        <Icon name="heart" size={24} color="#ff3b30" />
      </TouchableOpacity>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Icon name="heart-outline" size={48} color="#9ca3af" />
      <Text style={styles.emptyText}>No saved items. Start adding favorites!</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saved Items</Text>
      </View>
      {savedItems.length === 0 ? (
        renderEmpty()
      ) : (
        <FlatList
          data={savedItems}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </SafeAreaView>
  );
};

export default SavedItems;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  listContainer: { padding: 20 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 2,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 15,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  price: {
    fontSize: 14,
    color: '#888',
    marginTop: 5,
  },
  heartButton: {
    padding: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 8,
    color: '#6b7280',
    fontSize: 16,
  },
});
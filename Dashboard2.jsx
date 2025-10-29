import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TextInput,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native'; // ✅ Add this

const { width } = Dimensions.get('window');

const PolyShopHubzHome = () => {
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('Home');
  const [realtimeItems, setRealtimeItems] = useState([]);
  const navigation = useNavigation(); // ✅ Hook for navigation

  const categories = [
    { id: 1, icon: 'book-open-variant', label: 'Books', color: '#4a90e2' },
    { id: 2, icon: 'cellphone', label: 'Gadgets', color: '#50c878' },
    { id: 3, icon: 'tshirt-crew', label: 'Fashion', color: '#ff6b6b' },
    { id: 4, icon: 'food', label: 'Food', color: '#ffa500' },
  ];

  const featuredItems = [
    { id: 1, price: 'RM15.00', image: 'placeholder' },
    { id: 2, price: 'RM25.00', image: 'placeholder' },
  ];

  const bottomTabs = [
    { id: 1, icon: 'home', label: 'Home', route: 'Dashboard' },
    { id: 2, icon: 'plus-circle', label: 'Sell', route: 'Sell' },
    { id: 4, icon: 'magnify', label: 'Search', route: 'Search' },
    { id: 5, icon: 'account', label: 'Profile', route: 'Profile' },
  ];

  // Simulate real-time items
  useEffect(() => {
    const initialItems = [
      { id: 1, title: 'Engineering Textbook', price: 'RM45.00', seller: 'Ahmad', category: 'Books', time: '2 mins ago', image: 'book' },
      { id: 2, title: 'iPhone 12 Pro', price: 'RM2,800.00', seller: 'Sarah', category: 'Gadgets', time: '5 mins ago', image: 'cellphone' },
      { id: 3, title: 'Nike Sneakers', price: 'RM180.00', seller: 'Wei Lun', category: 'Fashion', time: '10 mins ago', image: 'shoe-sneaker' },
    ];
    setRealtimeItems(initialItems);

    const interval = setInterval(() => {
      const newItem = {
        id: Date.now(),
        title: getRandomTitle(),
        price: `RM${(Math.random() * 500 + 10).toFixed(2)}`,
        seller: getRandomSeller(),
        category: getRandomCategory(),
        time: 'Just now',
        image: getRandomIcon(),
      };

      setRealtimeItems(prev => [newItem, ...prev].slice(0, 10));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const getRandomTitle = () => {
    const titles = ['Math Textbook', 'Samsung Galaxy', 'Denim Jacket', 'Nasi Lemak Set', 'Calculator', 'Laptop Stand', 'Backpack', 'Power Bank'];
    return titles[Math.floor(Math.random() * titles.length)];
  };
  const getRandomSeller = () => ['Ali', 'Siti', 'Kumar', 'Mei Ling', 'Farah', 'Rajan'][Math.floor(Math.random() * 6)];
  const getRandomCategory = () => ['Books', 'Gadgets', 'Fashion', 'Food'][Math.floor(Math.random() * 4)];
  const getRandomIcon = () => ['book', 'cellphone', 'tshirt-crew', 'food', 'laptop'][Math.floor(Math.random() * 5)];

  const handleTabPress = (tab) => {
    setActiveTab(tab.label);
    navigation.navigate(tab.route); // ✅ Navigate to the route
  };

  const CategoryItem = ({ item }) => (
    <TouchableOpacity style={styles.categoryItem} activeOpacity={0.7}>
      <View style={[styles.categoryIcon, { backgroundColor: `${item.color}20` }]}>
        <Icon name={item.icon} size={24} color={item.color} />
      </View>
      <Text style={styles.categoryLabel}>{item.label}</Text>
    </TouchableOpacity>
  );

  const FeaturedItem = ({ item }) => (
    <View style={styles.featuredItem}>
      <View style={styles.itemImageContainer}>
        <Icon name="image" size={40} color="#ccc" />
      </View>
      <Text style={styles.itemPrice}>{item.price}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#e3f2fd" barStyle="dark-content" />

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appTitle}>PolyShopHubz</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Icon name="magnify" size={20} color="#999" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search items..."
              value={searchText}
              onChangeText={setSearchText}
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoriesContainer}>
            {categories.map((category) => (
              <CategoryItem key={category.id} item={category} />
            ))}
          </View>
        </View>

        {/* Featured Listings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Listings</Text>
          <View style={styles.featuredContainer}>
            {featuredItems.map((item) => (
              <FeaturedItem key={item.id} item={item} />
            ))}
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* ✅ Bottom Navigation with Navigation */}
      <View style={styles.bottomNav}>
        {bottomTabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={styles.tabItem}
            onPress={() => handleTabPress(tab)}
            activeOpacity={0.7}
          >
            <Icon
              name={tab.icon}
              size={24}
              color={activeTab === tab.label ? '#2c5aa0' : '#999'}
            />
            <Text
              style={[
                styles.tabLabel,
                { color: activeTab === tab.label ? '#2c5aa0' : '#999' },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e3f2fd' },
  scrollContainer: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 15 },
  appTitle: { fontSize: 28, fontWeight: 'bold', color: '#2c5aa0', textAlign: 'left' },
  searchContainer: { paddingHorizontal: 20, marginBottom: 20 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    elevation: 2,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: '#333' },
  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#333', marginHorizontal: 20, marginBottom: 15 },
  categoriesContainer: { flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: 20 },
  categoryItem: { alignItems: 'center', flex: 1 },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryLabel: { fontSize: 12, color: '#333', textAlign: 'center', fontWeight: '500' },
  featuredContainer: { flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: 20 },
  featuredItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    width: (width - 60) / 2,
    elevation: 2,
  },
  itemImageContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  itemPrice: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  bottomSpacing: { height: 20 },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 10,
    elevation: 8,
    shadowColor: '#000',
  },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 8 },
  tabLabel: { fontSize: 10, marginTop: 4, fontWeight: '500' },
});

export default PolyShopHubzHome;

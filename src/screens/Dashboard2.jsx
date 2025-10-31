import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
  Dimensions,
  FlatList,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { getProducts } from '../../services/productsService';
import auth from '@react-native-firebase/auth';

const { width } = Dimensions.get('window');

const CategoryCard = ({ item, onPress }) => (
  <TouchableOpacity style={styles.categoryCard} activeOpacity={0.8} onPress={onPress}>
    <View style={[styles.categoryIconContainer, { backgroundColor: item.color }]}>
      <Icon name={item.icon} size={30} color="#fff" />
    </View>
    <Text style={styles.categoryLabel}>{item.label}</Text>
  </TouchableOpacity>
);

const ProductCard = ({ item, onPress }) => (
  <TouchableOpacity style={styles.productCard} onPress={onPress} activeOpacity={0.8}>
    <Image source={{ uri: item.photos[0] }} style={styles.productImage} />
    <View style={styles.productInfo}>
      <Text style={styles.productTitle} numberOfLines={2}>{item.title}</Text>
      <Text style={styles.productPrice}>RM{item.price.toFixed(2)}</Text>
    </View>
  </TouchableOpacity>
);

const PolyShopHubzHome = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [products, setProducts] = useState([]);
  const [lastVisible, setLastVisible] = useState(null);
  const [loading, setLoading] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);
  const [userName, setUserName] = useState('Guest');
  const navigation = useNavigation();

  const categories = [
    { id: 1, icon: 'book-open-variant', label: 'Books', color: '#4a90e2' },
    { id: 2, icon: 'cellphone', label: 'Gadgets', color: '#50c878' },
    { id: 3, icon: 'tshirt-crew', label: 'Fashion', color: '#ff6b6b' },
    { id: 4, icon: 'food', label: 'Food', color: '#ffa500' },
    { id: 5, icon: 'gamepad-variant', label: 'Games', color: '#9b59b6' },
  ];

  const bottomTabs = [
    { id: 1, icon: 'home-variant', label: 'Home', route: 'Dashboard' },
    { id: 2, icon: 'plus-circle-outline', label: 'Sell', route: 'Sell' },
    { id: 3, icon: 'magnify', label: 'Search', route: 'Search' },
    { id: 4, icon: 'account-circle-outline', label: 'Profile', route: 'Profile' },
  ];

  const fetchProducts = async () => {
    if (loading || allLoaded) return;

    setLoading(true);
    try {
      const { products: newProducts, lastVisible: newLastVisible } = await getProducts(lastVisible);
      if (newProducts.length > 0) {
        setProducts(prevProducts => [...prevProducts, ...newProducts]);
        setLastVisible(newLastVisible);
      } else {
        setAllLoaded(true);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();

    const user = auth().currentUser;
    if (user) {
      setUserName(user.displayName || 'User');
    }
  }, []);

  const handleLoadMore = () => {
    fetchProducts();
  };

  const handleTabPress = (tab) => {
    setActiveTab(tab.label);
    navigation.navigate(tab.route);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      
      <View style={styles.header}>
        <View>
          <Text style={styles.headerGreeting}>Good Morning!</Text>
          <Text style={styles.headerUser}>{userName}</Text>
        </View>
        <TouchableOpacity>
          <Icon name="bell-outline" size={28} color="#333" />
        </TouchableOpacity>
      </View>

      <FlatList
        ListHeaderComponent={() => (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Categories</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContainer}>
                {categories.map((category) => (
                  <CategoryCard 
                    key={category.id} 
                    item={category} 
                    onPress={() => navigation.navigate('Category', { category: category.label })} 
                  />
                ))}
              </ScrollView>
            </View>

            <Text style={styles.sectionTitle}>Recent Items</Text>
          </>
        )}
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard item={item} onPress={() => navigation.navigate('ViewProduct', { productId: item.id })} />
        )}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => {
          if (loading) {
            return <ActivityIndicator size="large" color="#007bff" />;
          }
          if (allLoaded) {
            return <Text style={styles.allLoadedText}>No more products</Text>;
          }
          return null;
        }}
        contentContainerStyle={styles.productList}
      />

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
              size={28}
              color={activeTab === tab.label ? '#007bff' : '#888'}
            />
            <Text
              style={[
                styles.tabLabel,
                { color: activeTab === tab.label ? '#007bff' : '#888' },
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
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerGreeting: { fontSize: 16, color: '#888' },
  headerUser: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginHorizontal: 20, marginBottom: 15 },
  categoriesContainer: { paddingHorizontal: 20 },
  categoryCard: {
    alignItems: 'center',
    marginRight: 15,
  },
  categoryIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryLabel: { fontSize: 14, color: '#333', fontWeight: '500' },
  productList: {
    paddingHorizontal: 15,
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    width: (width - 50) / 2,
    marginBottom: 20,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  productImage: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  productInfo: {
    padding: 10,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007bff',
  },
  allLoadedText: { textAlign: 'center', padding: 20, color: '#999' },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 10 },
  tabLabel: { fontSize: 12, marginTop: 4 },
});

export default PolyShopHubzHome;
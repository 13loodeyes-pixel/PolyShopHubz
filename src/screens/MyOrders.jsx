import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const MyOrders = () => {
  const [orders] = useState([
    { id: 'ORD001', item: 'Smartphone Case', seller: 'Tech Store', price: 35, date: '2025-10-15', status: 'delivered' },
    { id: 'ORD002', item: 'Headphones', seller: 'Audio Pro', price: 120, date: '2025-10-20', status: 'in-transit' },
    { id: 'ORD003', item: 'USB Cable', seller: 'Electronics Hub', price: 15, date: '2025-10-25', status: 'pending' },
  ]);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'delivered':
        return { backgroundColor: '#d4edda', color: '#155724' };
      case 'in-transit':
        return { backgroundColor: '#cce5ff', color: '#004085' };
      case 'pending':
        return { backgroundColor: '#fff3cd', color: '#856404' };
      case 'cancelled':
        return { backgroundColor: '#f8d7da', color: '#721c24' };
      default:
        return { backgroundColor: '#e2e3e5', color: '#383d41' };
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'delivered': return 'Delivered';
      case 'in-transit': return 'In Transit';
      case 'pending': return 'Pending';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const renderItem = ({ item }) => {
    const statusStyle = getStatusStyle(item.status);

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.itemTitle}>{item.item}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.backgroundColor }]}>
            <Text style={[styles.statusText, { color: statusStyle.color }]}>
              {getStatusText(item.status)}
            </Text>
          </View>
        </View>
        <View style={styles.cardBody}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Order ID:</Text>
            <Text style={styles.value}>{item.id}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Seller:</Text>
            <Text style={styles.value}>{item.seller}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Price:</Text>
            <Text style={styles.value}>RM{item.price.toFixed(2)}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Date:</Text>
            <Text style={styles.value}>{item.date}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
      </View>
      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Icon name="package-variant-closed" size={48} color="#9ca3af" />
          <Text style={styles.emptyText}>No orders yet. Start shopping!</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#333', textAlign: 'center' },
  listContainer: { padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 20, marginBottom: 20, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 15 },
  itemTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  statusBadge: { borderRadius: 20, paddingVertical: 5, paddingHorizontal: 10 },
  statusText: { fontSize: 12, fontWeight: 'bold' },
  cardBody: { marginTop: 10 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  label: { fontSize: 14, color: '#888' },
  value: { fontSize: 14, color: '#333', fontWeight: '500' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { marginTop: 8, color: '#6b7280', fontSize: 16 },
});

export default MyOrders;
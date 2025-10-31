import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  Image,
  ScrollView,
  Share,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Buy = ({ route, navigation }) => {
  const item = route?.params?.item || {
    title: 'Unknown Item',
    description: 'No description available',
    price: 0,
    category: 'General',
    condition: 'Used',
    id: Date.now().toString(),
  };

  const [showQR, setShowQR] = useState(false);

  const generateQRCode = (amount, reference) => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=MAYBANK_PAYMENT_${reference}_RM${amount}`;
  };

  const handleConfirmPurchase = () => {
    Alert.alert(
      'Confirm Purchase',
      `Are you sure you want to buy "${item.title}" for RM ${item.price?.toFixed(2)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Confirm', onPress: () => setShowQR(true) },
      ]
    );
  };

  const handlePaymentComplete = () => {
    Alert.alert(
      'Payment Confirmation',
      'Have you completed the payment?',
      [
        { text: 'Not Yet', style: 'cancel' },
        {
          text: 'Yes, Paid',
          onPress: () => {
            setShowQR(false);
            Alert.alert(
              'Success',
              'Payment confirmed! The seller will contact you soon.',
              [
                {
                  text: 'OK',
                  onPress: () => {
                    if (navigation) {
                      navigation.navigate('Dashboard');
                    }
                  },
                },
              ]
            );
          },
        },
      ]
    );
  };

  const handleShareQR = async () => {
    try {
      await Share.share({
        message: `Payment QR Code for ${item.title} - RM ${item.price?.toFixed(2)}`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Checkout</Text>
      </View>
      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Item Details</Text>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.itemDescription}>{item.description}</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Category:</Text>
            <Text style={styles.detailValue}>{item.category}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Condition:</Text>
            <Text style={styles.detailValue}>{item.condition}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Price Summary</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Item Price:</Text>
            <Text style={styles.priceValue}>RM {item.price?.toFixed(2)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Amount:</Text>
            <Text style={styles.totalValue}>RM {item.price?.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentMethod}>
            <Image
              source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Maybank_Logo.svg/320px-Maybank_Logo.svg.png' }}
              style={styles.maybankLogo}
              resizeMode="contain"
            />
            <Text style={styles.paymentText}>Maybank QR Pay</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.confirmButton}
          onPress={handleConfirmPurchase}
        >
          <Icon name="shield-check-outline" size={24} color="#fff" />
          <Text style={styles.confirmButtonText}>Proceed to Payment</Text>
        </TouchableOpacity>

        <Modal
          visible={showQR}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowQR(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Scan to Pay</Text>
                <TouchableOpacity onPress={() => setShowQR(false)}>
                  <Icon name="close" size={24} color="#333" />
                </TouchableOpacity>
              </View>

              <View style={styles.qrContainer}>
                <Image
                  source={{ uri: generateQRCode(item.price, item.id) }}
                  style={styles.qrCode}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.amountContainer}>
                <Text style={styles.amountLabel}>Amount to Pay</Text>
                <Text style={styles.amountValue}>RM {item.price?.toFixed(2)}</Text>
              </View>

              <View style={styles.instructionsContainer}>
                <Text style={styles.instructionsTitle}>How to Pay:</Text>
                <Text style={styles.instructionText}>1. Open your Maybank2u app</Text>
                <Text style={styles.instructionText}>2. Tap on QR Pay</Text>
                <Text style={styles.instructionText}>3. Scan this QR code and complete payment</Text>
              </View>

              <View style={styles.modalButtons}>
                <TouchableOpacity 
                  style={styles.modalButton}
                  onPress={handleShareQR}
                >
                  <Icon name="share-variant" size={20} color="#007bff" />
                  <Text style={styles.modalButtonText}>Share QR</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.modalButton, styles.paidButton]}
                  onPress={handlePaymentComplete}
                >
                  <Icon name="check-circle-outline" size={20} color="#fff" />
                  <Text style={[styles.modalButtonText, { color: '#fff' }]}>I've Paid</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Buy;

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
  content: {
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  itemTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  itemDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
  },
  priceValue: {
    fontSize: 14,
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007bff',
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  maybankLogo: {
    width: 40,
    height: 40,
    marginRight: 15,
  },
  paymentText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  confirmButton: {
    backgroundColor: '#007bff',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 10,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    width: '90%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  qrContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  qrCode: {
    width: 250,
    height: 250,
  },
  amountContainer: {
    alignItems: 'center',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  amountLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  amountValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  instructionsContainer: {
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  instructionText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  modalButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 14,
    borderRadius: 10,
    gap: 8,
  },
  modalButtonText: {
    color: '#007bff',
    fontSize: 16,
    fontWeight: '600',
  },
  paidButton: {
    backgroundColor: '#28a745',
  },
});
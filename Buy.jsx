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
  Share
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const Buy = ({ route, navigation }) => {
  // Add safety checks for route and params
  const item = route?.params?.item || {
    title: 'Unknown Item',
    description: 'No description available',
    price: 0,
    category: 'General',
    condition: 'Used',
    location: 'Not specified',
    id: Date.now().toString()
  };

  const [showQR, setShowQR] = useState(false);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  // Generate Maybank QR code URL (example)
  const generateQRCode = (amount, reference) => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=MAYBANK_PAYMENT_${reference}_RM${amount}`;
  };

  const handleConfirmPurchase = () => {
    Alert.alert(
      'Confirm Purchase',
      `Are you sure you want to buy "${item.title}" for RM ${item.price?.toFixed(2)}?`,
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Confirm',
          onPress: () => setShowQR(true)
        }
      ]
    );
  };

  const handlePaymentComplete = () => {
    Alert.alert(
      'Payment Confirmation',
      'Have you completed the payment?',
      [
        {
          text: 'Not Yet',
          style: 'cancel'
        },
        {
          text: 'Yes, Paid',
          onPress: () => {
            setPaymentConfirmed(true);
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
                  }
                }
              ]
            );
          }
        }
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
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Item Details */}
        <View style={styles.itemCard}>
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
          
          {item.location && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Location:</Text>
              <Text style={styles.detailValue}>{item.location}</Text>
            </View>
          )}
        </View>

        {/* Price Summary */}
        <View style={styles.priceCard}>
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

        {/* Payment Method */}
        <View style={styles.paymentCard}>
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

        {/* Confirm Button */}
        <TouchableOpacity 
          style={styles.confirmButton}
          onPress={handleConfirmPurchase}
        >
          <FontAwesome name="shopping-cart" size={20} color="#fff" />
          <Text style={styles.confirmButtonText}>Confirm Purchase</Text>
        </TouchableOpacity>

        {/* QR Code Modal */}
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
                  <FontAwesome name="times" size={24} color="#333" />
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
                <View style={styles.instructionRow}>
                  <Text style={styles.instructionNumber}>1.</Text>
                  <Text style={styles.instructionText}>Open Maybank2u app</Text>
                </View>
                <View style={styles.instructionRow}>
                  <Text style={styles.instructionNumber}>2.</Text>
                  <Text style={styles.instructionText}>Tap on QR Pay</Text>
                </View>
                <View style={styles.instructionRow}>
                  <Text style={styles.instructionNumber}>3.</Text>
                  <Text style={styles.instructionText}>Scan this QR code</Text>
                </View>
                <View style={styles.instructionRow}>
                  <Text style={styles.instructionNumber}>4.</Text>
                  <Text style={styles.instructionText}>Complete payment</Text>
                </View>
              </View>

              <View style={styles.modalButtons}>
                <TouchableOpacity 
                  style={styles.shareButton}
                  onPress={handleShareQR}
                >
                  <FontAwesome name="share-alt" size={18} color="#003366" />
                  <Text style={styles.shareButtonText}>Share QR</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.paidButton}
                  onPress={handlePaymentComplete}
                >
                  <FontAwesome name="check-circle" size={18} color="#fff" />
                  <Text style={styles.paidButtonText}>I've Paid</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </ScrollView>
  );
};

export default Buy;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6F0FF',
  },
  content: {
    padding: 20,
  },
  itemCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003366',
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
  priceCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
    color: '#003366',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#003366',
  },
  paymentCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
    backgroundColor: '#003366',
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
    marginLeft: 10,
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
    color: '#003366',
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
    backgroundColor: '#E6F0FF',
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
    color: '#003366',
  },
  instructionsContainer: {
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#003366',
    marginBottom: 10,
  },
  instructionRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  instructionNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#003366',
    marginRight: 10,
    width: 20,
  },
  instructionText: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  shareButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E6F0FF',
    padding: 14,
    borderRadius: 10,
    gap: 8,
  },
  shareButtonText: {
    color: '#003366',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  paidButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#28a745',
    padding: 14,
    borderRadius: 10,
    gap: 8,
  },
  paidButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
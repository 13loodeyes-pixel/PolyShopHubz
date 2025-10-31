
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TextInput,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

const FAQ_DATA = [
  {
    id: '1',
    question: 'How do I sell an item?',
    answer: 'To sell an item, navigate to the "Sell" tab from the bottom navigation bar. Fill in the product details, upload photos, and post your listing. Your item will then be visible to other users.',
  },
  {
    id: '2',
    question: 'How can I contact a seller?',
    answer: 'On the product details page, you can find seller information. You can use the provided contact details to get in touch with the seller directly.',
  },
  {
    id: '3',
    question: 'Is my payment information secure?',
    answer: 'We use a secure QR code payment system. We do not store your credit card or bank account information on our servers.',
  },
  {
    id: '4',
    question: 'How do I report a problem with a listing?',
    answer: 'If you find an issue with a listing, such as incorrect information or suspicious activity, you can report it from the product details page. Our team will review the report and take appropriate action.',
  },
  {
    id: '5',
    question: 'Can I change my username?',
    answer: 'Yes, you can change your display name from the "Edit Profile" section in your profile.',
  },
];

const FaqItem = ({ item, expanded, setExpanded }) => {
  const isExpanded = expanded === item.id;

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(isExpanded ? null : item.id);
  };

  return (
    <View style={styles.faqItem}>
      <TouchableOpacity style={styles.questionContainer} onPress={toggleExpand} activeOpacity={0.8}>
        <Text style={styles.questionText}>{item.question}</Text>
        <Icon name={isExpanded ? 'chevron-up' : 'chevron-down'} size={24} color="#007bff" />
      </TouchableOpacity>
      {isExpanded && (
        <View style={styles.answerContainer}>
          <Text style={styles.answerText}>{item.answer}</Text>
        </View>
      )}
    </View>
  );
};

const FAQsScreen = () => {
  const [searchText, setSearchText] = useState('');
  const [expanded, setExpanded] = useState(null);

  const filteredData = FAQ_DATA.filter(item =>
    item.question.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FAQs</Text>
      </View>

      <View style={styles.searchContainer}>
        <Icon name="magnify" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for questions..."
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor="#888"
        />
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <FaqItem item={item} expanded={expanded} setExpanded={setExpanded} />}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No questions found.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 10,
    paddingHorizontal: 15,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    height: 50,
  },
  listContainer: {
    paddingHorizontal: 20,
  },
  faqItem: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 15,
    padding: 20,
    elevation: 2,
  },
  questionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  questionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  answerContainer: {
    marginTop: 15,
  },
  answerText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
  },
});

export default FAQsScreen;

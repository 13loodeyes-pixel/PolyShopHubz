import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// ✅ Move these components OUTSIDE of SettingsScreen
const SettingItem = ({ title, onPress, showArrow = true, rightComponent = null }) => (
  <TouchableOpacity
    style={styles.settingItem}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <Text style={styles.settingText}>{title}</Text>
    {rightComponent || (showArrow && <Icon name="chevron-right" size={20} color="#ccc" />)}
  </TouchableOpacity>
);

const SectionHeader = ({ title }) => (
  <Text style={styles.sectionHeader}>{title}</Text>
);

const SettingsScreen = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleBackPress = () => {
    console.log('Back pressed');
    // Add navigation back logic here
  };

  const handleMenuPress = (item) => {
    console.log(`${item} pressed`);
    // Add navigation logic here
  };

  const toggleNotifications = (value) => {
    setNotificationsEnabled(value);
    console.log('Notifications toggled:', value);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
          <Icon name="arrow-left" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Account Section */}
        <SectionHeader title="Account" />
        <View style={styles.section}>
          <SettingItem title="Edit Profile" onPress={() => handleMenuPress('Edit Profile')} />
           {/*<SettingItem title="Change Password" onPress={() => handleMenuPress('Change Password')} />
        Account Section */}
        </View>

        {/* Preferences Section */}
        <SectionHeader title="Preferences" />
        <View style={styles.section}>
          <SettingItem
            title="Notifications"
            showArrow={false}
            rightComponent={
              <Switch
                value={notificationsEnabled}
                onValueChange={toggleNotifications}
                trackColor={{ false: '#e0e0e0', true: '#007bff' }}
                thumbColor={notificationsEnabled ? '#fff' : '#f4f3f4'}
              />
            }
          />
          <SettingItem title="Dark Mode" onPress={() => handleMenuPress('Dark Mode')} />
         
        </View>

        {/* Help & Support Section */}
        <SectionHeader title="Help & Support" />
        <View style={styles.section}>
          <SettingItem title="FAQs" onPress={() => handleMenuPress('FAQs')} />
          <SettingItem title="Contact Support" onPress={() => handleMenuPress('Contact Support')} />
        </View>

        {/* Additional Options */}
        <View style={styles.additionalOptions}>
          <TouchableOpacity style={styles.logoutButton}>
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
          <View style={styles.versionInfo}>
            <Text style={styles.versionText}>Version 1.0.0</Text>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#333' },
  placeholder: { width: 32 },
  scrollContainer: { flex: 1 },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 24,
    marginBottom: 8,
    marginLeft: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  settingText: { fontSize: 16, color: '#333', flex: 1 },
  additionalOptions: { marginTop: 32, marginHorizontal: 16 },
  logoutButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  logoutText: { fontSize: 16, color: '#ff4444', fontWeight: '500' },
  versionInfo: { alignItems: 'center', paddingVertical: 16 },
  versionText: { fontSize: 14, color: '#999' },
  bottomSpacing: { height: 40 },
});

export default SettingsScreen;

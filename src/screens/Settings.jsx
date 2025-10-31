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
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

const SettingItem = ({ icon, title, onPress, rightComponent = null }) => (
  <TouchableOpacity style={styles.settingItem} onPress={onPress} activeOpacity={0.7}>
    <Icon name={icon} size={24} color="#007bff" style={styles.settingIcon} />
    <Text style={styles.settingText}>{title}</Text>
    <View style={styles.rightContainer}>
      {rightComponent || <Icon name="chevron-right" size={24} color="#ccc" />}
    </View>
  </TouchableOpacity>
);

const SettingsScreen = () => {
  const navigation = useNavigation();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleMenuPress = (screenName) => {
    navigation.navigate(screenName);
  };

  const toggleNotifications = (value) => setNotificationsEnabled(value);

  const toggleDarkMode = (value) => setDarkMode(value);

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <SettingItem
            icon="account-circle-outline"
            title="Edit Profile"
            onPress={() => handleMenuPress('EditProfile')}
          />
        </View>

        <View style={styles.section}>
          <SettingItem
            icon="bell-outline"
            title="Notifications"
            rightComponent={
              <Switch
                value={notificationsEnabled}
                onValueChange={toggleNotifications}
                trackColor={{ false: '#777', true: '#007bff' }}
                thumbColor={notificationsEnabled ? '#fff' : '#f4f3f4'}
              />
            }
          />
          <SettingItem
            icon="theme-light-dark"
            title="Dark Mode"
            rightComponent={
              <Switch
                value={darkMode}
                onValueChange={toggleDarkMode}
                trackColor={{ false: '#777', true: '#007bff' }}
                thumbColor={darkMode ? '#fff' : '#f4f3f4'}
              />
            }
          />
        </View>

        <View style={styles.section}>
          <SettingItem
            icon="help-circle-outline"
            title="FAQs"
            onPress={() => handleMenuPress('FAQs')}
          />
          <SettingItem
            icon="information-outline"
            title="Contact Support"
            onPress={() => handleMenuPress('ContactSupport')}
          />
        </View>

        <View style={styles.section}>
          <SettingItem
            icon="logout"
            title="Log Out"
            onPress={handleLogout}
            rightComponent={null}
          />
        </View>

        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>
      </ScrollView>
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
  section: {
    backgroundColor: '#fff',
    marginVertical: 10,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  settingIcon: {
    marginRight: 20,
  },
  settingText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  rightContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  versionContainer: {
    padding: 20,
    alignItems: 'center',
  },
  versionText: {
    fontSize: 14,
    color: '#aaa',
  },
});

export default SettingsScreen;
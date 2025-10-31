import React, { useEffect } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';

// ADD THESE FIREBASE IMPORTS
import firestore from '@react-native-firebase/firestore';
import { firebase } from '@react-native-firebase/app';

enableScreens();

import Login from './screens/Login';
import SignUp from './screens/SignUp';
import Dashboard2 from './screens/Dashboard2';
import Profile from './screens/Profile';
import Settings from './screens/Settings';
import EditProfile from './screens/EditProfile';
import Sell from './screens/Sell';
import SplashScreen from './screens/SplashScreen';
import ContactSupport from './screens/ContactSupport';
import SavedItems from './screens/SavedItems';
import MyListings from './screens/MyListings';
import MyOrders from './screens/MyOrders';
import ViewProduct from './screens/ViewProduct';
import FAQs from './screens/FAQs';
import CategoryScreen from './screens/CategoryScreen';

const Stack = createNativeStackNavigator();

function App() {
  console.log('App.jsx: App component rendered!'); // <--- Added console.log
  const isDarkMode = useColorScheme() === 'dark';

  // CONFIGURE FIRESTORE ON APP START
  useEffect(() => {
    // Check if Firebase is initialized
    try {
      const app = firebase.app();
      console.log('✅ Firebase initialized:', app.options.projectId);
      
      // Configure Firestore settings
      firestore().settings({
        persistence: true, // Enable offline persistence
        cacheSizeBytes: firestore.CACHE_SIZE_UNLIMITED,
      });
      
      console.log('✅ Firestore configured successfully');
    } catch (error) {
      console.error('❌ Firebase initialization error:', error);
    }
  }, []);
 
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Splash"
          screenOptions={{
            headerShown: true,
            headerStyle: {
              backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
            },
            headerTintColor: isDarkMode ? '#ffffff' : '#000000',
            contentStyle: {
              backgroundColor: isDarkMode ? '#000000' : '#ffffff',
            },
          }}
        >
          <Stack.Screen 
            name="ContactSupport" 
            component={ContactSupport}
            options={{ title: 'Contact Support' }}
          />

          <Stack.Screen 
            name="Splash" 
            component={SplashScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="Login" 
            component={Login}
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="SignUp" 
            component={SignUp}
            options={{ title: 'Create Account' }}
          />
          <Stack.Screen 
            name="Dashboard" 
            component={Dashboard2}
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="Profile" 
            component={Profile}
            options={{ title: 'My Profile' }}
          />
          <Stack.Screen 
            name="Settings" 
            component={Settings}
            options={{ title: 'Settings' }}
          />

          <Stack.Screen 
            name="MyListings" 
            component={MyListings}
            options={{ title: 'My Listings' }}
          />
          <Stack.Screen 
            name="MyOrders" 
            component={MyOrders}
            options={{ title: 'My Orders' }}
          />

          <Stack.Screen 
            name="EditProfile" 
            component={EditProfile}
            options={{ title: 'Edit Profile' }}
          />
          <Stack.Screen 
            name="Sell" 
            component={Sell}
            options={{ title: 'Sell Item' }}
          />
          <Stack.Screen 
            name="SavedItems" 
            component={SavedItems}
            options={{ title: 'Saved Items' }}
          />
          <Stack.Screen 
            name="ViewProduct" 
            component={ViewProduct}
            options={{ title: 'Product Details' }}
          />
          <Stack.Screen 
            name="FAQs" 
            component={FAQs}
            options={{ title: 'Frequently Asked Questions' }}
          />
          <Stack.Screen 
            name="Category" 
            component={CategoryScreen}
            options={{ title: 'Category' }}
          />
     
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
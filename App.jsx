import React from 'react';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';
enableScreens();



import Login from './Login';
import SignUp from './SignUp';
import Dashboard2 from './Dashboard2';
import Profile from './Profile';
import Settings from './Settings';
import EditProfile from './EditProfile';
import Sell from './Sell';
import SplashScreen from './SplashScreen';



const Stack = createNativeStackNavigator();

function App() {
  const isDarkMode = useColorScheme() === 'dark';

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
            name="EditProfile" 
            component={EditProfile}
            options={{ title: 'Edit Profile' }}
          />
          <Stack.Screen 
            name="Sell" 
            component={Sell}
            options={{ title: 'Sell Item' }}
          />

          
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
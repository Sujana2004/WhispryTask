// navigation/AppNavigator.jsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import NewsFeedScreen from '../screens/NewsFeedScreen';
import CityNewsScreen from '../screens/CityNewsScreen';
import LiveNewsScreen from '../screens/LiveNewsScreen';
import NewsDetailScreen from '../screens/NewsDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Home Stack
function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#FFF',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen
        name="NewsFeed"
        component={NewsFeedScreen}
        options={{ title: '📰 News Feed' }}
      />
      <Stack.Screen
        name="NewsDetail"
        component={NewsDetailScreen}
        options={{ title: 'Article' }}
      />
    </Stack.Navigator>
  );
}

// City Stack
function CityStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#FFF',
      }}
    >
      <Stack.Screen
        name="CityNews"
        component={CityNewsScreen}
        options={{ title: '🏙️ City News' }}
      />
      <Stack.Screen
        name="NewsDetail"
        component={NewsDetailScreen}
        options={{ title: 'Article' }}
      />
    </Stack.Navigator>
  );
}

// Main Tab Navigator
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Home') {
              iconName = focused ? 'newspaper' : 'newspaper-outline';
            } else if (route.name === 'City') {
              iconName = focused ? 'location' : 'location-outline';
            } else if (route.name === 'Live') {
              iconName = focused ? 'radio' : 'radio-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: '#888',
          tabBarStyle: {
            paddingBottom: 8,
            paddingTop: 8,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '500',
          },
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{ title: 'News' }}
        />
        <Tab.Screen
          name="City"
          component={CityStack}
          options={{ title: 'By City' }}
        />
        <Tab.Screen
          name="Live"
          component={LiveNewsScreen}
          options={{
            title: 'Live',
            headerShown: true,
            headerStyle: { backgroundColor: '#1A1A1A' },
            headerTintColor: '#FF3B30',
            headerTitle: '⚡ Live News',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
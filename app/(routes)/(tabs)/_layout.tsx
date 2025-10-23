import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import React from 'react';
import { View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import HomeTabScreen from './(home)/index';
import PlansTabScreen from './PlansTabScreen';
import SettingsTabScreen from './SettingsTabScreen';
import WorkoutsTabScreen from './Workouts';

const Tab = createMaterialTopTabNavigator();

export default function TabLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: '#0F172A' }}>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#3B82F6',
          tabBarInactiveTintColor: '#64748B',
          tabBarLabelStyle: { 
            fontSize: 11, 
            fontWeight: '600',
            textTransform: 'none',
          },
          tabBarStyle: { 
            backgroundColor: '#0F172A',
            elevation: 0,
            shadowOpacity: 0,
            borderTopWidth: 0,
          },
          tabBarIndicatorStyle: {
            backgroundColor: '#3B82F6',
            height: 3,
          },
          tabBarItemStyle: {
            paddingVertical: 8,
          },
          tabBarPressColor: 'rgba(59, 130, 246, 0.1)',
          swipeEnabled: true,
        }}
      >
        <Tab.Screen
          name="home"
          component={HomeTabScreen}
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => (
              <Icon name="home-outline" size={20} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="workouts"
          component={WorkoutsTabScreen}
          options={{
            title: 'Workouts',
            tabBarIcon: ({ color }) => (
              <Icon name="barbell-outline" size={20} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="plans"
          component={PlansTabScreen}
          options={{
            title: 'Plans',
            tabBarIcon: ({ color }) => (
              <Icon name="calendar-outline" size={20} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="settings"
          component={SettingsTabScreen}
          options={{
            title: 'Settings',
            tabBarIcon: ({ color }) => (
              <Icon name="settings-outline" size={20} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </View>
  );
}
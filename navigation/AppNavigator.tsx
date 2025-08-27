
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import QuestListScreen from '../screens/QuestListScreen';
import QuestDetailScreen from '../screens/QuestDetailScreen';
import BadgeListScreen from '../screens/BadgeListScreen';
import SettingsScreen from '../screens/SettingsScreen';
import RewardDrawModal from '../screens/RewardDrawModal';

import { HomeStackParamList, TabParamList, RootStackParamList } from '../types';

const Stack = createStackNavigator<HomeStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();
const RootStack = createStackNavigator<RootStackParamList>();

const HomeStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="QuestList" component={QuestListScreen} options={{ title: 'マイクエスト' }} />
      <Stack.Screen name="QuestDetail" component={QuestDetailScreen} options={{ title: 'クエスト詳細' }} />
    </Stack.Navigator>
  );
};

const MainTabs = () => {
    return (
        <Tab.Navigator screenOptions={{ headerShown: false }}>
            <Tab.Screen 
                name="Home"
                component={HomeStack} 
                options={{
                    title: 'ホーム',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="home" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen 
                name="Badges" 
                component={BadgeListScreen} 
                options={{
                    title: 'バッジ',
                    headerShown: true,
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="trophy-variant" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen 
                name="Settings" 
                component={SettingsScreen} 
                options={{
                    title: '設定',
                    headerShown: true,
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="cog" color={color} size={size} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}

const AppNavigator = () => {
  return (
    <RootStack.Navigator screenOptions={{ presentation: 'modal', headerShown: false }}>
      <RootStack.Screen name="Main" component={MainTabs} />
      <RootStack.Screen name="RewardDraw" component={RewardDrawModal} />
    </RootStack.Navigator>
  );
};

export default AppNavigator;

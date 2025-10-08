import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import { Marathon } from './src/types';

// Тип для наших экранов
export type RootStackParamList = {
  Home: undefined;
  Marathon: { marathon: Marathon };
  Task: { marathonId: number; day: number };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'Мои марафоны' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
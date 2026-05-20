// src/navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen    from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import CategoryScreen  from '../screens/CategoryScreen';
import DetailScreen    from '../screens/DetailScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{ headerShown: false }}>

                <Stack.Screen name="Login"     component={LoginScreen} />
                <Stack.Screen name="Dashboard" component={DashboardScreen} />
                <Stack.Screen name="Detail"    component={DetailScreen} />

                {/* Category screens - pakai CategoryScreen yang sama */}
                <Stack.Screen
                    name="Sapi"
                    children={(props) => (
                        <CategoryScreen {...props} kategori="Sapi" />
                    )}
                />
                <Stack.Screen
                    name="Domba"
                    children={(props) => (
                        <CategoryScreen {...props} kategori="Domba" />
                    )}
                />
                <Stack.Screen
                    name="Kambing"
                    children={(props) => (
                        <CategoryScreen {...props} kategori="Kambing" />
                    )}
                />

            </Stack.Navigator>
        </NavigationContainer>
    );
}
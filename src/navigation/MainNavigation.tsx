import React, { useEffect, useRef } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Home from '../features/app/home/screens/Home';
import Chats from '../features/app/chats/screens/Chats';
import Profile from '../features/app/profile/Profile';
import Settings from '../features/app/settings/Settings';
import { useScroll } from '../context/ScrollContext';
import { Animated } from 'react-native';

const MainNavigation = () => {
    const Stack = createBottomTabNavigator();
    const { direction } = useScroll();
    const hide = direction === 'up' ? true : false

    // Animate Tab Bar ...
    const translate = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        Animated.timing(translate, {
            toValue: hide ? 100 : 0,
            duration: 250,
            useNativeDriver: true,
        }).start();
    }, [hide])

    return (
        <Stack.Navigator screenOptions={{
            tabBarStyle: {
                position: 'absolute',
                transform: [{ translateY: translate }]
            }
        }} >
            <Stack.Screen name='Home' component={Home} />
            <Stack.Screen name='Chats' component={Chats} />
            <Stack.Screen name='Profile' component={Profile} />
            <Stack.Screen name='Settings' component={Settings} />
        </Stack.Navigator>
    )
}

export default MainNavigation
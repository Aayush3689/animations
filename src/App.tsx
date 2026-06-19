import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native'
import MainNavigation from './navigation/MainNavigation'
import ScrollProvider from './context/ScrollContext'

const App = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <ScrollProvider>
          <MainNavigation />
        </ScrollProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}

export default App
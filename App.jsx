import { StyleSheet } from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreens/HomeScreen'
import PracticeScreen from './screens/ExampracticeScreens/PracticeScreen'
import UTMEpreviewScreen from './screens/ExampracticeScreens/UTMEpreviewScreen'
import UTMEpracticeScreen from './screens/ExampracticeScreens/UTMEpracticeScreen';
import NotesScreen from './screens/NotesScreens/NotesScreen'
import GenioScreen from './screens/GenioScreens/GenioScreen'
import MoreScreen from './screens/MoreScreen'
import NotificationScreen from './screens/NotificationScreens/NotificationScreen'
import ViewNotificationScreen from './screens/NotificationScreens/ViewNotificationScreen'
import Splash from './screens/OtherScreens/SplashScreen'
import OnboardingScreen from './screens/OtherScreens/OnboardingScreen'
import SignuponeScreen from './screens/AuthenticationScreens/SignuponeScreen'
import TermsScreen from './screens/PolicyScreens/TermsScreen'
import SignuptwoScreen from './screens/AuthenticationScreens/SignuptwoScreen'
import PrivacyScreen from './screens/PolicyScreens/PrivacyScreen'
import FlashcardScreen from './screens/FlashCardScreens/FlashcardScreen'

const Stack = createNativeStackNavigator();

const App = () => {

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName='Splash' screenOptions={{headerShown: false, animation: 'fade', }}>
          <Stack.Screen name="Splash" component={Splash} options={{ animation: 'none' }} />
          <Stack.Screen name="OnboardingScreen" component={OnboardingScreen} />
          <Stack.Screen name="SignuponeScreen" component={SignuponeScreen} />
          <Stack.Screen name="SignuptwoScreen" component={SignuptwoScreen} />
          <Stack.Screen name="HomeScreen" component={HomeScreen} />
          <Stack.Screen name="PracticeScreen" component={PracticeScreen} />
          <Stack.Screen name="UTMEpreviewScreen" component={UTMEpreviewScreen} />
          <Stack.Screen name="UTMEpracticeScreen" component={UTMEpracticeScreen} />
          <Stack.Screen name="NotesScreen" component={NotesScreen} />
          <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
          <Stack.Screen name="ViewNotificationScreen" component={ViewNotificationScreen} />
          <Stack.Screen name="GenioScreen" component={GenioScreen} />
          <Stack.Screen name="FlashcardScreen" component={FlashcardScreen} />
          <Stack.Screen name="MoreScreen" component={MoreScreen} />
          <Stack.Screen name="TermsScreen" component={TermsScreen} />
          <Stack.Screen name="PrivacyScreen" component={PrivacyScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}

export default App

const styles = StyleSheet.create({})

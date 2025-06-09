import 'react-native-reanimated'

import { StyleSheet } from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// INTRODUCTION SCREENS
import Splash from './screens/IntroductionScreens/SplashScreen';
import OnboardingScreen from './screens/IntroductionScreens/OnboardingScreen';

//AUTHENTICATION SCREENS
import SignuponeScreen from './screens/AuthenticationScreens/SignuponeScreen'
import SignuptwoScreen from './screens/AuthenticationScreens/SignuptwoScreen'

//HOME SCREENS
import HomeScreen from './screens/HomeScreens/HomeScreen'
import SearchContentsScreen from './screens/HomeScreens/SearchContentsScreen';
import ViewAllScreen from './screens/HomeScreens/ViewAllScreen';
import ViewAllEachScreen from './screens/HomeScreens/ViewAllEachScreen';
import SyllabusScreen from './screens/HomeScreens/SyllabusScreen';
import ViewSyllabusScreen from './screens/HomeScreens/ViewSyllabusScreen';
import TopicDrillScreen from './screens/HomeScreens/TopicDrillScreen';

//PRACTICE SCREENS
import PracticeScreen from './screens/ExampracticeScreens/PracticeScreen'
import ALLpreviewScreen from './screens/ExampracticeScreens/ALLpreviewScreen'
import ALLpracticeScreen from './screens/ExampracticeScreens/ALLpracticeScreen';
import ALLresultpreviewScreen from './screens/ExampracticeScreens/ALLresultpreviewScreen';
import ALL2resultpreviewScreen from './screens/ExampracticeScreens/ALL2resultpreviewScreen';
import ALLsolutionScreen from './screens/ExampracticeScreens/ALLsolutionScreen';
import ALL2practiceScreen from './screens/ExampracticeScreens/ALL2practiceScreen';

//NOTES SCREENS
import NotesScreen from './screens/NotesScreens/NotesScreen'
import ViewTopicsScreen from './screens/NotesScreens/ViewTopicsScreen';
import ViewSubTopicsScreen from './screens/NotesScreens/ViewSubTopicsScreen';
import ViewNoteScreen from './screens/NotesScreens/ViewNoteScreen';
import SearchNoteContentsScreen from './screens/NotesScreens/SearchNoteContentsScreen';

//PROFILE SCREENS
import ProfileScreen from './screens/ProfileScreens/ProfileScreen';
import EditProfileScreen from './screens/ProfileScreens/EditProfileScreen';

//POLICY SCREENS
import TermsScreen from './screens/PolicyScreens/TermsScreen'
import PrivacyScreen from './screens/PolicyScreens/PrivacyScreen'

//NOTIFICATION SCREENS
import NotificationScreen from './screens/NotificationScreens/NotificationScreen'
import ViewNotificationScreen from './screens/NotificationScreens/ViewNotificationScreen'

import GenioScreen from './screens/GenioScreens/GenioScreen'
import MoreScreen from './screens/MoreScreen'
import FlashcardScreen from './screens/FlashCardScreens/FlashcardScreen'

const Stack = createNativeStackNavigator();

const App = () => {

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName='Splash' screenOptions={{headerShown: false, animation: 'fade', }}>
          {/* INTRODUCTION SCREENS */}
          <Stack.Screen name="Splash" component={Splash} options={{ animation: 'none' }} />
          <Stack.Screen name="OnboardingScreen" component={OnboardingScreen} />

          {/* AUTHENTICATION SCREENS */}
          <Stack.Screen name="SignuponeScreen" component={SignuponeScreen} />
          <Stack.Screen name="SignuptwoScreen" component={SignuptwoScreen} />

          {/* HOME SCREENS */}
          <Stack.Screen name="HomeScreen" component={HomeScreen} />
          <Stack.Screen name="SearchContentsScreen" component={SearchContentsScreen} />
          <Stack.Screen name="ViewAllScreen" component={ViewAllScreen} />
          <Stack.Screen name="ViewAllEachScreen" component={ViewAllEachScreen} />
          <Stack.Screen name="SyllabusScreen" component={SyllabusScreen} />
          <Stack.Screen name="ViewSyllabusScreen" component={ViewSyllabusScreen} />
          <Stack.Screen name="TopicDrillScreen" component={TopicDrillScreen} />

          {/* PRACTICE SCREENS */}
          <Stack.Screen name="PracticeScreen" component={PracticeScreen} />
          <Stack.Screen name="ALLpreviewScreen" component={ALLpreviewScreen} />
          <Stack.Screen name="ALLpracticeScreen" component={ALLpracticeScreen} />
          <Stack.Screen name="ALL2practiceScreen" component={ALL2practiceScreen} />
          <Stack.Screen name="ALLresultpreviewScreen" component={ALLresultpreviewScreen} />
          <Stack.Screen name="ALL2resultpreviewScreen" component={ALL2resultpreviewScreen} />
          <Stack.Screen name="ALLsolutionScreen" component={ALLsolutionScreen} />

          {/* NOTE SCREENS */}
          <Stack.Screen name="NotesScreen" component={NotesScreen} />
          <Stack.Screen name="ViewTopicsScreen" component={ViewTopicsScreen} />
          <Stack.Screen name="ViewSubTopicsScreen" component={ViewSubTopicsScreen} />
          <Stack.Screen name="ViewNoteScreen" component={ViewNoteScreen} />
          <Stack.Screen name="SearchNoteContentsScreen" component={SearchNoteContentsScreen} />

          {/* PROFILE SCREENS */}
          <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
          <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} />

          {/* NOTIFICATION SCREENS */}
          <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
          <Stack.Screen name="ViewNotificationScreen" component={ViewNotificationScreen} />

          {/* POLICY SCREENS */}
          <Stack.Screen name="TermsScreen" component={TermsScreen} />
          <Stack.Screen name="PrivacyScreen" component={PrivacyScreen} />

          <Stack.Screen name="GenioScreen" component={GenioScreen} />
          <Stack.Screen name="FlashcardScreen" component={FlashcardScreen} />
          <Stack.Screen name="MoreScreen" component={MoreScreen} />
          
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}

export default App

const styles = StyleSheet.create({})

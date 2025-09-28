import { StyleSheet } from 'react-native'
import React, { useEffect } from 'react';
import SplashScreen from 'react-native-splash-screen';;
import { NavigationContainer } from '@react-navigation/native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// INTRODUCTION SCREENS
import Splash from './screens/IntroductionScreens/SplashScreen';
import OnboardingScreen from './screens/IntroductionScreens/OnboardingScreen';

//AUTHENTICATION SCREENS
import SignuponeScreen from './screens/AuthenticationScreens/SignuponeScreen/SignuponeScreen'
import SignuptwoScreen from './screens/AuthenticationScreens/SignuptwoScreen/SignuptwoScreen'

//HOME SCREENS
import HomeScreen from './screens/HomeScreens/HomeScreen/HomeScreen'
import SearchContentsScreen from './screens/HomeScreens/SearchContentsScreen/SearchContentsScreen';
import ViewAllScreen from './screens/HomeScreens/ViewAllScreen/ViewAllScreen';
import ViewAllEachScreen from './screens/HomeScreens/ViewAllEachScreen/ViewAllEachScreen';
import SyllabusScreen from './screens/HomeScreens/SyllabusScreen/SyllabusScreen';
import ViewSyllabusScreen from './screens/HomeScreens/ViewSyllabusScreen/ViewSyllabusScreen';

//PRACTICE SCREENS
import PracticeScreen from './screens/ExampracticeScreens/PracticeScreen/PracticeScreen'
import ALLpreviewScreen from './screens/ExampracticeScreens/ALLpreviewScreen/ALLpreviewScreen'
import ALLpracticeScreen from './screens/ExampracticeScreens/ALLpracticeScreen/ALLpracticeScreen';
import ALLresultpreviewScreen from './screens/ExampracticeScreens/ALLresultpreviewScreen/ALLresultpreviewScreen';
import ALL2resultpreviewScreen from './screens/ExampracticeScreens/ALL2resultpreviewScreen/ALL2resultpreviewScreen';
import ALLsolutionScreen from './screens/ExampracticeScreens/ALLsolutionScreen/ALLsolutionScreen';
import ALL2solutionScreen from './screens/ExampracticeScreens/ALL2solutionScreen/ALL2solutionScreen';
import ALL2practiceScreen from './screens/ExampracticeScreens/ALL2practiceScreen/ALL2practiceScreen';
import PreparingQuestionsScreen from './screens/ExampracticeScreens/PreparingQuestionsScreen/PreparingQuestionsScreen';

//NOTES SCREENS
import NotesScreen from './screens/NotesScreens/NotesScreen/NotesScreen'
import ViewNoteTopicsScreen from './screens/NotesScreens/ViewNoteTopicsScreen/ViewNoteTopicsScreen';
import ViewNoteSubTopicsScreen from './screens/NotesScreens/ViewNoteSubTopicsScreen/ViewNoteSubTopicsScreen';
import ViewNoteScreen from './screens/NotesScreens/ViewNoteScreen/ViewNoteScreen';
import SearchNoteContentsScreen from './screens/NotesScreens/SearchNoteContentsScreen/SearchNoteContentsScreen';

//PROFILE SCREENS
import ProfileScreen from './screens/ProfileScreens/ProfileScreen/ProfileScreen';
import EditProfileScreen from './screens/ProfileScreens/EditProfileScreen/EditProfileScreen';

//POLICY SCREENS
import TermsScreen from './screens/PolicyScreens/TermsScreen'
import PrivacyScreen from './screens/PolicyScreens/PrivacyScreen'

//NOTIFICATION SCREENS
import NotificationScreen from './screens/NotificationScreens/NotificationScreen/NotificationScreen'
import ViewNotificationScreen from './screens/NotificationScreens/ViewNotificationScreen/ViewNotificationScreen'

//TOPIC DRILL SCREENS
import TopicDrillPreviewScreen from './screens/TopicDrillScreens/TopicDrillPreviewScreen/TopicDrillPreviewScreen';
import TopicDrillScreen from './screens/TopicDrillScreens/TopicDrillScreen/TopicDrillScreen';
import TopicDrillresultpreviewScreen from './screens/TopicDrillScreens/TopicDrillresultpreviewScreen/TopicDrillresultpreviewScreen';
import TopicDrillsolutionScreen from './screens/TopicDrillScreens/TopicDrillsolutionScreen/TopicDrillsolutionScreen';
import PreparingDrillQuestionsScreen from './screens/TopicDrillScreens/PreparingDrillQuestionsScreen/PreparingDrillQuestionsScreen';

//FLASHCARD SCREENS
import FlashcardScreen from './screens/FlashCardScreens/FlashcardScreen/FlashcardScreen'
import FlashcardPreviewScreen from './screens/FlashCardScreens/FlashcardPreviewScreen/FlashcardPreviewScreen';

//EXTRA SCREEN
import NoInternetConnectionScreen from './screens/ExtraScreens/NoInternetConnectionScreen/NoInternetConnectionScreen';
import BlockUserScreen from './screens/ExtraScreens/BlockUserScreen/BlockUserScreen';
import UpdateappScreen from './screens/ExtraScreens/UpdateappScreen/UpdateappScreen';

import GenioScreen from './screens/GenioScreens/GenioScreen'
import MoreScreen from './screens/MoreScreens/MoreScreen'

const Stack = createNativeStackNavigator();

const App = () => {

  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hide(); 
    }, 100);
  }, []);

  return (
    <GestureHandlerRootView>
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

          {/* PRACTICE SCREENS */}
          <Stack.Screen name="PracticeScreen" component={PracticeScreen} />
          <Stack.Screen name="ALLpreviewScreen" component={ALLpreviewScreen} />
          <Stack.Screen name="ALLpracticeScreen" component={ALLpracticeScreen} />
          <Stack.Screen name="ALL2practiceScreen" component={ALL2practiceScreen} />
          <Stack.Screen name="ALLresultpreviewScreen" component={ALLresultpreviewScreen} />
          <Stack.Screen name="ALL2resultpreviewScreen" component={ALL2resultpreviewScreen} />
          <Stack.Screen name="ALLsolutionScreen" component={ALLsolutionScreen} />
          <Stack.Screen name="ALL2solutionScreen" component={ALL2solutionScreen} />
          <Stack.Screen name="PreparingQuestionsScreen" component={PreparingQuestionsScreen} />
          <Stack.Screen name="PreparingDrillQuestionsScreen" component={PreparingDrillQuestionsScreen} />

          {/* NOTE SCREENS */}
          <Stack.Screen name="NotesScreen" component={NotesScreen} />
          <Stack.Screen name="ViewNoteTopicsScreen" component={ViewNoteTopicsScreen} />
          <Stack.Screen name="ViewNoteSubTopicsScreen" component={ViewNoteSubTopicsScreen} />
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

          {/* TOPIC DRILL SCREEN */}
          <Stack.Screen name="TopicDrillPreviewScreen" component={TopicDrillPreviewScreen} />
          <Stack.Screen name="TopicDrillScreen" component={TopicDrillScreen} />
          <Stack.Screen name="TopicDrillresultpreviewScreen" component={TopicDrillresultpreviewScreen} />
          <Stack.Screen name="TopicDrillsolutionScreen" component={TopicDrillsolutionScreen} />

          {/* FLASHCARD SCREEN */}
          <Stack.Screen name="FlashcardScreen" component={FlashcardScreen} />
          <Stack.Screen name="FlashcardPreviewScreen" component={FlashcardPreviewScreen} />

          {/* EXTRA SCREEN */}
          <Stack.Screen name="NoInternetConnectionScreen" component={NoInternetConnectionScreen} />
          <Stack.Screen name="BlockUserScreen" component={BlockUserScreen} />
          <Stack.Screen name="UpdateappScreen" component={UpdateappScreen} />

          <Stack.Screen name="GenioScreen" component={GenioScreen} />
          <Stack.Screen name="MoreScreen" component={MoreScreen} />
          
        </Stack.Navigator>
      </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

export default App

const styles = StyleSheet.create({})

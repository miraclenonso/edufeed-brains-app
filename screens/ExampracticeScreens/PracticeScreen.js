import React, { useCallback, useEffect } from 'react';
import { StatusBar, View, ScrollView, BackHandler } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { SafeAreaView } from 'react-native-safe-area-context';

import styles from '../../styles/PracticeScreenStyles/PracticeScreenStyle';
import Colors from '../../themes/colors';

import BottomMenu from '../../components/PracticeScreenComponents/BottomMenu';
import Header from '../../components/PracticeScreenComponents/Header';
import UTMEView from '../../components/PracticeScreenComponents/UTMEView';
import PostUTMEView from '../../components/PracticeScreenComponents/PostUTMEView';
import MainView2 from '../../components/PracticeScreenComponents/MainView2';
import MainView3 from '../../components/PracticeScreenComponents/MainView3';
import MainView4 from '../../components/PracticeScreenComponents/MainView4';
import MainView5 from '../../components/PracticeScreenComponents/MainView5';

const PracticeScreen = ({ navigation, route }) => {
  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor("white", false);
        } catch (error) {
          console.log('Failed to set navigation bar color:', error);
        }
      };

      setNavBarColor();
    }, [])
  );

  // FOR BACK PRESS 

   useEffect(() => {
    const backAction = () => {
      BackHandler.exitApp(); // Instantly exit the app
      return true; // Prevent default navigation
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove(); // Clean up
  }, []);

  const theClass = "UTME";

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle="dark-content" />

      <View style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <Header />
          {theClass == "UTME" && (
            <>
            <UTMEView navigation={navigation} route={route} />
            </>
          )}
          {theClass == "SSS" && (
            <>
            <MainView2 navigation={navigation} />
            </>
          )}
          {theClass == "JSS" && (
            <>
            <MainView3 navigation={navigation} />
            </>
          )}
          {theClass == "BASIC" && (
            <>
            <MainView4 navigation={navigation} />
            </>
          )}
          {theClass == "HI" && (
            <>
            <MainView5 navigation={navigation} />
            </>
          )}
        </ScrollView>
      </View>

      <View style={styles.bottomUI}>
        <BottomMenu navigation={navigation} />
      </View>
    </SafeAreaView>
  );
};

export default PracticeScreen;
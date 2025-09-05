import { StatusBar, Text, View, BackHandler } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import styles from '../../styles/NotesScreenStyles/NotesScreenStyle'
import Colors from '../../themes/colors'
import Header from '../../components/NotesScreenComponents/Header'
import Switch from '../../components/NotesScreenComponents/Switch'
import Tab1 from '../../components/NotesScreenComponents/Tab1'
import Tab2 from '../../components/NotesScreenComponents/Tab2'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import BottomMenu from '../../components/NotesScreenComponents/BottomMenu'
import { SafeAreaView } from 'react-native-safe-area-context'

const NotesScreen = ({navigation}) => {

  const [currentTab, setCurrentTab] = useState("TAB1");

  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor("white", false); // Or whatever color Home should have
        } catch (error) {
          console.log('Failed to set navigation bar color:', error);
        }
      };

      setNavBarColor();
    }, [])
  );

  // FOR MOVING BACK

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

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <View style={{flex: 1}}>
        <Header/>
        <Switch setCurrentTab={setCurrentTab} />

        {currentTab === "TAB1" && (
          <>
          <Tab1 navigation={navigation} />
          </>
        )}

        {currentTab === "TAB2" && (
          <>
          <Tab2 navigation={navigation} />
          </>
        )}

      </View>
      <View style={styles.bottomUI}>
        <BottomMenu navigation={navigation} />
      </View>
    </SafeAreaView>
  )
}

export default NotesScreen;
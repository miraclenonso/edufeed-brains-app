import { StatusBar, Text, View, StyleSheet } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../themes/colors'
import Header from '../../components/ViewNoteScreenComponents/Header';
import Switch from '../../components/ViewNoteScreenComponents/Switch';
import Tab1 from '../../components/ViewNoteScreenComponents/Tab1';
import Tab2 from '../../components/ViewNoteScreenComponents/Tab2';
import changeNavigationBarColor from 'react-native-navigation-bar-color'

const ViewNoteScreen = ({ navigation, route }) => {

  const {title} = route.params;

  const [currentTab, setCurrentTab] = useState("TAB1");

  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor(Colors.bgprimary, false); // Or whatever color Home should have
        } catch (error) {
          console.log('Failed to set navigation bar color:', error);
        }
      };

      setNavBarColor();
    }, [])
  );

  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <View style={{flex: 1}}>
        <Header title={title} navigation={navigation}/>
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
    </View>
  )
}

export default ViewNoteScreen;

const styles = StyleSheet.create({
  mainBG: {
        flex: 1,
        backgroundColor: Colors.bgprimary,
        paddingTop: wp("1.5%"),
        paddingHorizontal: wp("6%"),
    },
})
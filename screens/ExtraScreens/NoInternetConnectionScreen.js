import { StatusBar, View, StyleSheet, ScrollView } from 'react-native'
import React, { useCallback, useEffect } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import Colors from '../../themes/colors'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import Body1 from '../../components/NoInternetConnectionScreenComponents/Body1'
import Body2 from '../../components/NoInternetConnectionScreenComponents/Body2'
import Body3 from '../../components/NoInternetConnectionScreenComponents/Body3'
import { SafeAreaView } from 'react-native-safe-area-context'

const NoInternetConnectionScreen = ({navigation}) => {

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
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <Body1/>
      <Body2/>
      <Body3 navigation={navigation} />
    </SafeAreaView>
  )
}

export default NoInternetConnectionScreen;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
    backgroundColor: Colors.bgprimary,
    paddingTop: wp("1.5%"),
    paddingHorizontal: wp("6%"),
  },
})
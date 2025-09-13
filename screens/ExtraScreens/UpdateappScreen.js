import { StatusBar, View, StyleSheet, ScrollView } from 'react-native'
import React, { useCallback, useEffect } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import Colors from '../../themes/colors'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import Body1 from '../../components/UpdateappScreenComponents/Body1'
import Body2 from '../../components/UpdateappScreenComponents/Body2'
import Body3 from '../../components/UpdateappScreenComponents/Body3'
import DeviceInfo from 'react-native-device-info';

import { SafeAreaView } from 'react-native-safe-area-context'

const UpdateappScreen = ({ navigation, route }) => {

  const { data } = route.params; 

  useEffect(()=> console.log(data), [])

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
      <Body2 data={data} />
      <Body3 navigation={navigation} data={data} />
    </SafeAreaView>
  )
}

export default UpdateappScreen;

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
import { StyleSheet, Text, View, Image, StatusBar, ToastAndroid, } from 'react-native'
import React, { useEffect, useRef, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Colors from '../../themes/colors'
import LottieView from 'lottie-react-native';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { checkAppUpdate } from '../../utils/Authentication/checkAppUpdate';
import { checkSessionAndRedirect } from '../../utils/Authentication/checkSessionAndRedirect';
import { SafeAreaView } from 'react-native-safe-area-context';

const Splash = ({navigation, route}) => {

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

useEffect(() => {
  if (route?.params?.skipUpdate) {
    // Coming from "Remind me later"
    checkSessionAndRedirect(navigation);
  } else {
    // Normal app start
    checkAppUpdate(navigation);
  }
}, [route?.params]);



  return (
    <SafeAreaView style={styles.bg}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle="dark-content" />
      <View style={styles.bg1}>
        <Image style={styles.imglogo} source={require('../../assets/images/OtherIcons/splash_screen_img.jpg')} />
      </View>
      <View style={styles.bg2}>
        <LottieView style={styles.lot} source={require('../../assets/lottie/loading.json')} autoPlay={true} />
      </View>
    </SafeAreaView>
  )
}

export default Splash;

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: 'orange'
  },
  bg1: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.bgprimary,
  },
  bg2: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: hp('15'),
    backgroundColor: Colors.bgprimary,
  },
  imglogo: {
    height: hp('15%'),
    width: hp('41%'),
    resizeMode: 'cover',
    marginTop: hp('12%'),
  },
  lot: {
    height: wp('12%'),
    width: wp('12%'),
    marginTop: hp('3%')
   }
});
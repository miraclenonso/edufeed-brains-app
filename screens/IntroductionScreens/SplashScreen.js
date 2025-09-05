import { StyleSheet, Text, View, Image, StatusBar, ToastAndroid, } from 'react-native'
import React, { useEffect, useRef, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Colors from '../../themes/colors'
import LottieView from 'lottie-react-native';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { checkSessionAndRedirect } from '../../utils/Authentication/checkSessionAndRedirect';
import { SafeAreaView } from 'react-native-safe-area-context';
import NetInfo from '@react-native-community/netinfo';

const Splash = ({navigation}) => {

  useFocusEffect(
  useCallback(() => {
    const setNavBarColor = async () => {
      try {
        await changeNavigationBarColor("#020202", false); // Or whatever color Home should have
      } catch (error) {
        console.log('Failed to set navigation bar color:', error);
      }
    };

    setNavBarColor();
  }, [])
); 

useEffect(() => {
  // Check internet immediately
  NetInfo.fetch().then((state) => {
    if (!state.isConnected) {
      // ❌ No internet → show splash briefly then go to NoInternet
      setTimeout(() => {
        navigation.replace('NoInternetConnectionScreen');
      }, 1800); // show splash for ~1.8s
    } else {
      // ✅ Internet available → run your existing flow
     checkSessionAndRedirect(navigation);
    }
  });
}, []);


  return (
    <SafeAreaView style={styles.bg}>
      <StatusBar backgroundColor="#020202" barStyle={"light-content"}/>
      <View style={styles.bg1}>
        <Image style={styles.imglogo} source={require('../../images/splash_screen_img.jpg')} />
      </View>
      <View style={styles.bg2}>
        <LottieView style={styles.lot} source={require('../../lottie/loading.json')} autoPlay={true} />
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
import { StyleSheet, Text, View, Image, StatusBar, ToastAndroid, } from 'react-native'
import React, { useEffect, useRef, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Colors from '../../themes/colors'
import LottieView from 'lottie-react-native';
import SplashScreen from 'react-native-splash-screen';
import changeNavigationBarColor from 'react-native-navigation-bar-color';


const Splash = ({navigation}) => {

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

  const holdTimer = useRef(null);

  const startTimer = () => {
    holdTimer.current = setTimeout( () => {NextScreen()}, 3000);
  };

  const NextScreen = () => {
    try {
      navigation.replace('NoInternetConnectionScreen');
      } catch (error) {
        console.log("Navigation Error", error)
    }
  };

  useEffect( ()=> {
    SplashScreen.hide();
    startTimer();

    return () => {
      if (holdTimer.current) {
        clearTimeout(holdTimer.current);
      };
    };
  }, []);


  return (
    <View style={styles.bg}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <View style={styles.bg1}>
        <Image style={styles.imglogo} source={require('../../images/eblogoo.png')} />
      </View>
      <View style={styles.bg2}>
        <LottieView style={styles.lot} source={require('../../lottie/loading.json')} autoPlay={true} />
      </View>
    </View>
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
      height: hp('8%'),
      width: hp('34%'),
      resizeMode: 'cover',
      marginTop: hp('12%'),
    },
    lot: {
      height: hp('12%'),
      width: wp('12%'),
      marginTop: hp('3%')
    }
});
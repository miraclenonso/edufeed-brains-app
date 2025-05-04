import { StyleSheet, Text, View, StatusBar, ImageBackground, ToastAndroid, Pressable, Animated, TouchableOpacity } from 'react-native'
import Colors from '../../themes/colors'
import React, { useEffect, useRef, useState, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import Fonts from '../../themes/font';
import BouncyCheckbox from "react-native-bouncy-checkbox";
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const SignuponeScreen = ({navigation}) => {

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

  const ShowToast = () => {
    ToastAndroid.show('You need to accept the Terms and Conditions to proceed.', ToastAndroid.SHORT);
  }

  const [isChecked, setIsChecked] = useState(false);

  const nextScreen = () => {
    if (isChecked) {
      try {
        navigation.replace('SignuptwoScreen');
      } catch (error) {
        console.log("Navigation Error", error);
      }
    } else {
      ShowToast()
    }
  };

  const TScreen = () => {
    try {
        navigation.navigate('TermsScreen');
      } catch (error) {
        console.log("Navigation Error", error);
      }
  };

  const PScreen = () => {
    try {
        navigation.navigate('PrivacyScreen');
      } catch (error) {
        console.log("Navigation Error", error);
      }
  };


  const scaleAnim = useRef(new Animated.Value(1)).current;

  const pressIn =()=>{
    Animated.spring( scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const pressOut =()=>{
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };


  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <Text style={styles.txt1}>Welcome Back</Text>
      <Text style={styles.txt2}>Sign in with Google for instant access to all Edufeed Brains features</Text>
      
      <Pressable 
      onPressIn={pressIn}
      onPressOut={pressOut}
      onPress={()=> {nextScreen()}}
      >
        <Animated.View style={[styles.imageContainer, {transform: [{scale: scaleAnim}]}]}>
          <ImageBackground style={styles.imgBG} source={require('../../images/conwthggle.jpg')}></ImageBackground>
        </Animated.View>

      </Pressable>

      <BouncyCheckbox
        size={18}
        fillColor="#0088eb"
        unfillColor="#EDEDEE"
        textComponent={
          <Text style={{color: Colors.fontsecondary, textAlign: 'center', fontSize: 14, fontFamily: Fonts.secondary}}>By continuing with Google, you agree to our {''}
          <Text onPress={TScreen} style={{color: Colors.orangespecial, fontFamily: Fonts.secondary, textDecorationLine: 'underline'}}>Terms & Conditions</Text> and {''}
          <Text onPress={PScreen} style={{color: Colors.orangespecial, fontFamily: Fonts.secondary, textDecorationLine: 'underline'}}>Privacy Policy</Text>
          
          </Text>
        }
        iconStyle={{ borderColor: "blue", borderRadius: 5 }}
        innerIconStyle={{ borderWidth: 2, borderRadius: 5 }}
        onPress={(isChecked) => setIsChecked(isChecked)}
        style={styles.cbs}
      />
    </View>
  )
}

export default SignuponeScreen

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.bgprimary,
  },
  txt1: {
    fontSize: hp('4.8%'),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
  },
  txt2: {
    fontSize: hp('2.3%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
    textAlign: 'center',
    marginTop: hp('4%'),
    marginHorizontal: wp('8%'),
  },
  imageContainer: {
    width: wp('80%'),
    height: hp('7.5%'),
    overflow: 'hidden',
    borderRadius: 15,
    marginTop: hp('7%'),
  },
  cbtn: {
    width: '100%',
    height: '100%',
  },
  imgBG: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cbs: {
    marginHorizontal: wp('17%'),
    marginTop: hp('3%'),
  }
})
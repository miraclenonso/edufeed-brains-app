import { StyleSheet, Text, View, StatusBar, ImageBackground, ToastAndroid, Pressable, Animated, Platform } from 'react-native';
import Colors from '../../../themes/colors.js';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import Fonts from '../../../themes/font.js';
import BouncyCheckbox from "react-native-bouncy-checkbox";
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { handleGoogleSignIn } from '../../../utils/Authentication/googleSignIn.js.js';

const SignuponeScreen = ({ navigation }) => {
  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor(Colors.bgprimary, false);
        } catch (error) {
          console.log('Failed to set navigation bar color:', error);
        }
      };

      setNavBarColor();
    }, [])
  );

  const ShowToast = () => {
    ToastAndroid.show('You need to accept the Terms and Conditions to proceed.', ToastAndroid.SHORT);
  };

  const [isChecked, setIsChecked] = useState(false);
  const [idToken, setIdToken] = useState('');
  const [loading, setLoading] = useState(false);

  const nextScreen = () => {
    if (isChecked) {
      handleGoogleSignIn({ navigation, setLoading, setIdToken });
    } else {
      ShowToast();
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

  const pressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"} />
      <Text style={styles.txt1}>Get Started!</Text>
      <Text style={styles.txt2}>Sign up or log in with Google and start learning with Edufeed Brains App.</Text>

      <Pressable
        onPressIn={pressIn}
        onPressOut={pressOut}
        onPress={() => { nextScreen() }}
      >
        <Animated.View style={[styles.imageContainer, { transform: [{ scale: scaleAnim }] }]}>
          <ImageBackground style={styles.imgBG} source={require('../../../assets/images/OtherIcons/conwthggle.jpg')} />
        </Animated.View>
      </Pressable>

      <BouncyCheckbox
        size={18}
        fillColor="#0088eb"
        unfillColor="#EDEDEE"
        textComponent={
          <Text style={{ color: Colors.fontsecondary, textAlign: 'center', fontSize: 14, fontFamily: Fonts.secondary }}>
            By continuing with Google, you agree to our {''}
            <Text onPress={TScreen} style={{ color: Colors.orangespecial, fontFamily: Fonts.secondary, textDecorationLine: 'underline' }}>Terms & Conditions</Text> and {''}
            <Text onPress={PScreen} style={{ color: Colors.orangespecial, fontFamily: Fonts.secondary, textDecorationLine: 'underline' }}>Privacy Policy</Text>
          </Text>
        }
        iconStyle={{ borderColor: "blue", borderRadius: 5 }}
        innerIconStyle={{ borderWidth: 2, borderRadius: 5 }}
        onPress={(checked) => setIsChecked(checked)}
        style={styles.cbs}
      />

       {loading && (
        <>
        <View style={styles.loadingOverlay}>
         <LottieView style={styles.lot} source={require('../../../assets/lottie/loading.json')} autoPlay={true} />
        </View>
        </>
      )}

      <Text onPress={()=> navigation.navigate("EmailLogin")} style={{color: Colors.orangespecial, marginTop: 20, fontFamily: Fonts.primary}}>Login With Email/Password</Text>
     
    </SafeAreaView>
  );
};

export default SignuponeScreen;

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
  },
  loadingOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
    marginBottom: wp('12%'),
  },
  lot: {
    height: hp('12%'),
    width: wp('12%'),
    marginTop: hp('3%')
  }
});

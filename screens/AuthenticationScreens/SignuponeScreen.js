import { StyleSheet, Text, View, StatusBar, ImageBackground, ToastAndroid, Pressable, Animated, Platform } from 'react-native';
import Colors from '../../themes/colors';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import LottieView from 'lottie-react-native';
import Fonts from '../../themes/font';
import BouncyCheckbox from "react-native-bouncy-checkbox";
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { signUpWithGoogle, type GoogleCredential } from 'react-native-credentials-manager';
import supabase from '../../supabase/supabase';

const WEB_CLIENT_ID =
  '631047687699-a53cr2raghsieg37rq3kv82qkg53320e.apps.googleusercontent.com';

const registerWithGoogleOnAndroid = async (): Promise<GoogleCredential | null> => {
  if (Platform.OS !== 'android') {
    console.warn('Google Sign-In is only available on Android.');
    return null;
  }

  try {
    const credential = await signUpWithGoogle({
      serverClientId: WEB_CLIENT_ID,
      autoSelectEnabled: false,
      nonce: 'OPTIONAL_NONCE_FOR_SECURITY',
    });

    if (credential.type === 'google-signin') {
      const { id, idToken, displayName } = credential;
      console.log('✅ Google Sign-In successful:', { id, idToken, displayName });
      return credential;
    } else {
      console.warn('Unexpected credential type:', credential.type);
      return null;
    }
  } catch (error) {
    console.error('❌ Google Sign-In failed:', error);
    return null;
  }
};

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
      try {
        handleGoogleSignIn();
      } catch (error) {
        console.log("Navigation Error", error);
      }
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

  // ✅ Google Sign-In + Supabase Auth
  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const result = await registerWithGoogleOnAndroid();
      if (result?.idToken) {
        setIdToken(result.idToken);
        ToastAndroid.show(`Welcome ${result.displayName || 'User'}!`, ToastAndroid.SHORT);

        // ✅ Sign in to Supabase with Google ID Token
        const { error } = await supabase.auth.signInWithIdToken({
          provider: 'google',
          token: result.idToken,
        });

        if (error) {
          console.log("Supabase Sign-In Error:", error.message);
          ToastAndroid.show('We couldn’t sign you in. Please check your connection and try again.', ToastAndroid.SHORT);
        } else {
          navigation.replace('SignuptwoScreen');
        }
      } else {
        ToastAndroid.show('We couldn’t sign you in. Please check your connection and try again.', ToastAndroid.LONG);
      }
    } catch (e) {
      console.error('Google Sign-In Error:', e);
      ToastAndroid.show('We couldn’t sign you in. Please check your connection and try again.', ToastAndroid.LONG);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"} />
      <Text style={styles.txt1}>Welcome Back</Text>
      <Text style={styles.txt2}>Sign in with Google for instant access to all Edufeed Brains features</Text>

      <Pressable
        onPressIn={pressIn}
        onPressOut={pressOut}
        onPress={() => { nextScreen() }}
      >
        <Animated.View style={[styles.imageContainer, { transform: [{ scale: scaleAnim }] }]}>
          <ImageBackground style={styles.imgBG} source={require('../../images/conwthggle.jpg')} />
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
         <LottieView style={styles.lot} source={require('../../lottie/loading.json')} autoPlay={true} />
        </View>
        </>
      )}
     
    </View>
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

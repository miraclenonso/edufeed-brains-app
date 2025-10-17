import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  ToastAndroid,
  Pressable,
  Animated,
  TextInput,
} from 'react-native';
import Colors from '../../../themes/colors.js';
import React, { useRef, useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import Fonts from '../../../themes/font.js';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { handleEmailLogin } from '../../../utils/Authentication/authUtil.js';

const EmailLogin = ({ navigation }) => {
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
    ToastAndroid.show(
      'You need to accept the Terms and Conditions to proceed.',
      ToastAndroid.SHORT
    );
  };

  const [isChecked, setIsChecked] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const nextScreen = () => {
    if (isChecked) {
      handleEmailLogin({ navigation, setLoading, email, password });
    } else {
      ShowToast();
    }
  };

  const TScreen = () => navigation.navigate('TermsScreen');
  const PScreen = () => navigation.navigate('PrivacyScreen');

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.95, useNativeDriver: true }).start();
  };

  const pressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={'dark-content'} />
      <Text style={styles.txt1}>Email Login</Text>

      {/* ✅ Email Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter Email"
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* ✅ Password Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter Password"
        placeholderTextColor="#888"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {/* ✅ Login Button (Replaced ImageBackground with Clean Button) */}
      <Pressable
        onPressIn={pressIn}
        onPressOut={pressOut}
        onPress={nextScreen}
        disabled={loading}
      >
        <Animated.View
          style={[styles.loginButton, { transform: [{ scale: scaleAnim }] }]}
        >
          <Text style={styles.loginText}>
            {loading ? 'Logging in...' : 'Login'}
          </Text>
        </Animated.View>
      </Pressable>

      {/* ✅ Terms & Conditions */}
      <BouncyCheckbox
        size={18}
        fillColor={Colors.fontprimary}
        unfillColor="#EDEDEE"
        textComponent={
          <Text
            style={{
              color: Colors.fontsecondary,
              textAlign: 'center',
              fontSize: 14,
              fontFamily: Fonts.secondary,
            }}
          >
            By logging in, you agree to our{' '}
            <Text
              onPress={TScreen}
              style={{
                color: Colors.orangespecial,
                fontFamily: Fonts.secondary,
                textDecorationLine: 'underline',
              }}
            >
              Terms & Conditions
            </Text>{' '}
            and{' '}
            <Text
              onPress={PScreen}
              style={{
                color: Colors.orangespecial,
                fontFamily: Fonts.secondary,
                textDecorationLine: 'underline',
              }}
            >
              Privacy Policy
            </Text>
          </Text>
        }
        iconStyle={{ borderColor: 'blue', borderRadius: 5 }}
        innerIconStyle={{ borderWidth: 2, borderRadius: 5 }}
        onPress={(checked) => setIsChecked(checked)}
        style={styles.cbs}
      />

      {/* ✅ Loading Animation */}
      {loading && (
        <View style={styles.loadingOverlay}>
          <LottieView
            style={styles.lot}
            source={require('../../../assets/lottie/loading.json')}
            autoPlay={true}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

export default EmailLogin;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.bgprimary,
  },
  txt1: {
    fontSize: hp('4.8%'),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
  },
  input: {
    width: wp('80%'),
    height: hp('6%'),
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    marginTop: hp('3%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    backgroundColor: '#fff',
  },
  loginButton: {
    width: wp('80%'),
    height: hp('7%'),
    backgroundColor: Colors.fontprimary,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
    marginTop: hp('6%'),
    elevation: 3,
  },
  loginText: {
    color: '#fff',
    fontFamily: Fonts.primary,
    fontSize: hp('2.4%'),
  },
  cbs: {
    marginHorizontal: wp('17%'),
    marginTop: hp('3%'),
  },
  loadingOverlay: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
    marginBottom: wp('12%'),
  },
  lot: {
    height: hp('12%'),
    width: wp('12%'),
    marginTop: hp('3%'),
  },
});

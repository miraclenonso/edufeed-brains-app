import { StyleSheet, View, TextInput, Image, TouchableOpacity, Animated, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState, useRef } from 'react';
import Fonts from '../../../themes/font';
import Colors from '../../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Input = ({ userInput, setUserInput, onSend, show, setShow }) => {
  const [isFocused, setIsFocused] = useState(false);
  const buttonScale = useRef(new Animated.Value(1)).current;
  const borderAnim = useRef(new Animated.Value(0)).current;

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(borderAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(borderAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleButtonPressIn = () => {
    Animated.spring(buttonScale, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const handleButtonPressOut = () => {
    Animated.spring(buttonScale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const borderColor = borderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#D1D5DB', '#D1D5DB'],
  });

  const handleSend = () => {
    if (userInput.trim() === '') return;
    onSend(userInput);
    setUserInput('');
    setShow(false);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Animated.View style={[styles.inputCard, { borderColor }]}>
        <TextInput
          style={styles.input}
          textAlignVertical="center"
          multiline
          placeholder="Type your question here..."
          placeholderTextColor="#9CA3AF"
          value={userInput}
          onChangeText={setUserInput}
          onFocus={handleFocus}
          onBlur={handleBlur}
          accessibilityLabel="Question input field"
        />
        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSend}
          onPressIn={handleButtonPressIn}
          onPressOut={handleButtonPressOut}
          accessibilityLabel="Submit question"
        >
          <Animated.View style={[styles.buttonContent, { transform: [{ scale: buttonScale }] }]}>
            <Image
              style={styles.sendIcon}
              source={require('../../../assets/images/OtherIcons/send-icon.png')}
            />
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>
    </KeyboardAvoidingView>
  );
};

export default Input;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: wp('100%'),
    padding: wp('4%'),
    backgroundColor: '#EDEDEE',
  },
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    width: wp('90%'),
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1.5,
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1%'),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 0,
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    minHeight: hp('6%'),
    maxHeight: hp('12%'),
    fontFamily: Fonts.primary,
    fontSize: hp('2.2%'),
    color: Colors.fontsecondary,
    paddingVertical: hp('1%'),
    paddingRight: wp('2%'),
  },
  sendButton: {
    backgroundColor: Colors.fontsecondary,
    borderRadius: 40,
    padding: wp('2.2%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: wp('2%'),
  },
  buttonContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendIcon: {
    width: wp('5%'),
    height: wp('5%'),
    tintColor: '#FFFFFF',
  },
});
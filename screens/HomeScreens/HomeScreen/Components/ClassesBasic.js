import { StyleSheet, Text, View, Pressable, Animated } from 'react-native';
import React, { useState, useRef } from 'react';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const ClassesBasic = () => {
  const [selectedTerm, setSelectedTerm] = useState('1st Term');

  const scaleRefs = {
    '1st Term': useRef(new Animated.Value(1)).current,
    '2nd Term': useRef(new Animated.Value(1)).current,
    '3rd Term': useRef(new Animated.Value(1)).current,
  };

  const pressIn = (scaleRef) => {
    Animated.spring(scaleRef, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = (scaleRef, label) => {
    Animated.spring(scaleRef, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
    setSelectedTerm(label);
  };

  const renderButton = (label) => {
    const scaleRef = scaleRefs[label];

    return (
      <Pressable
        key={label}
        onPressIn={() => pressIn(scaleRef)}
        onPressOut={() => pressOut(scaleRef, label)}
      >
        <Animated.View
          style={[
            selectedTerm === label ? styles.buttonClicked : styles.buttonUnclicked,
            { transform: [{ scale: scaleRef }] },
          ]}
        >
          <Text style={selectedTerm === label ? styles.textClicked : styles.textUnclicked}>
            {label}
          </Text>
        </Animated.View>
      </Pressable>
    );
  };

  return (
    <View style={styles.mainBG}>
      <View style={styles.mainBtnUI}>
        {['1st Term', '2nd Term', '3rd Term'].map(renderButton)}
      </View>
    </View>
  );
};

export default ClassesBasic;

const styles = StyleSheet.create({
  mainBtnUI: {
    flexDirection: 'row',
    gap: wp("3.5%"),
  },
  mainBG: {
    marginTop: hp("3%"),
  },
  buttonClicked: {
    backgroundColor: Colors.fontprimary,
    borderRadius: 9,
    paddingHorizontal: wp("4%"),
    paddingVertical: hp("1.3%"),
  },
  buttonUnclicked: {
    backgroundColor: "#cccccc",
    borderRadius: 9,
    paddingHorizontal: wp("4%"),
    paddingVertical: hp("1.3%"),
  },
  textClicked: {
    color: Colors.bgprimary,
    fontSize: wp("2.5%"),
    fontFamily: Fonts.primary,
    textAlign: "center",
    opacity: 0.6,
  },
  textUnclicked: {
    color: Colors.fontprimary,
    fontSize: wp("2.5%"),
    fontFamily: Fonts.primary,
    textAlign: "center",
    opacity: 0.6,
  },
});

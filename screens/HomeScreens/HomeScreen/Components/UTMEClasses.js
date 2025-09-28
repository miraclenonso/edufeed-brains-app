import { StyleSheet, Text, View, Pressable, Animated } from 'react-native';
import React, { useState, useRef, useEffect } from 'react';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const UTMEClasses = ({navigation}) => {
  const [selectedTerm, setSelectedTerm] = useState('Overview');

  const scaleRefs = {
    'Overview': useRef(new Animated.Value(1)).current,
    'Syllabus': useRef(new Animated.Value(1)).current,
  };

  // Reset to Overview when screen comes into focus
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setSelectedTerm('Overview');
    });
    return unsubscribe;
  }, [navigation]);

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
    
    if (label === 'Syllabus') {
      // Temporarily show Syllabus as clicked before navigating
      setSelectedTerm(label);
      setTimeout(() => {
        navigation.replace('SyllabusScreen');
      }, 150); // Small delay to show the click effect
    } else {
      setSelectedTerm(label);
    }
  };

  const renderButton = (label) => {
    const scaleRef = scaleRefs[label];
    // Force Overview to always appear clicked when it's the selected term
    const isClicked = label === 'Overview' ? 
      (selectedTerm === 'Overview' || selectedTerm === '') : 
      selectedTerm === label;

    return (
      <Pressable
        key={label}
        onPressIn={() => pressIn(scaleRef)}
        onPressOut={() => pressOut(scaleRef, label)}
      >
        <Animated.View
          style={[
            isClicked ? styles.buttonClicked : styles.buttonUnclicked,
            { transform: [{ scale: scaleRef }] },
          ]}
        >
          <Text style={isClicked ? styles.textClicked : styles.textUnclicked}>
            {label}
          </Text>
        </Animated.View>
      </Pressable>
    );
  };

  return (
    <View style={styles.mainBG}>
      <View style={styles.mainBtnUI}>
        {['Overview', 'Syllabus'].map(renderButton)}
      </View>
    </View>
  );
};

export default UTMEClasses;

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
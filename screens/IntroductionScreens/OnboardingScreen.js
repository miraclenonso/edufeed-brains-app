import { StyleSheet, Text, View, Image, TouchableOpacity, StatusBar } from 'react-native'
import React, { useEffect, useState, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors'
import Fonts from '../../themes/font';
import LottieView from 'lottie-react-native';
import Onboarding from 'react-native-onboarding-swiper';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';

const OnboardingScreen = ({navigation}) => {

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

  const nextScreen = () => {
    try {
      navigation.replace('SignuponeScreen');
    } catch (error) {
      console.log("Navigation Error", error)
    }
  }

  const CustomButton = ({label, style, ...props}) => (
    <TouchableOpacity {...props} style={[styles.commandButton, style]}>
      <Text style={[styles.commandButtonText, label==="Next" || label==="Done" ? {color: "#cccccc"}: null ]}>{label}</Text>
    </TouchableOpacity>
  );

  const dotButton = ({selected}) => (
    <View style={[styles.dot, selected && styles.activeDot]} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle="dark-content" />
      <Onboarding
        containerStyles={styles.onboardingContainer}
        imageContainerStyles={styles.imageContainer}
        titleStyles={styles.title}
        subTitleStyles={styles.subtitle}
        onDone={nextScreen}
        onSkip={nextScreen}
        bottomBarHighlight={false}
        DoneButtonComponent={(props) => <CustomButton label="Done" style={styles.doneButton} {...props} />}
        NextButtonComponent={(props) => <CustomButton label="Next" style={styles.nextButton} {...props} />}
        SkipButtonComponent={(props) => <CustomButton label="Skip" style={styles.skipButton} {...props} />}
        DotComponent={dotButton}
        pages={[
          {
            backgroundColor: Colors.bgprimary,
            image: <LottieView style={styles.animation} source={require('../../assets/lottie/onboard1.json')} autoPlay loop />,
            title: 'Welcome to Our App',
            subtitle: 'Study smarter with flashcards, notes, topic drills, exam practice, and syllabus—all in one app.',
          },
          {
            backgroundColor: Colors.bgprimary,
            image: <LottieView style={styles.animation} source={require('../../assets/lottie/onboard2.json')} autoPlay loop />,
            title: 'Learn Anytime, Anywhere',
            subtitle: 'Access study materials and syllabus anytime, even on the go.',
          },
          {
            backgroundColor: Colors.bgprimary,
            image: <LottieView style={styles.animation} source={require('../../assets/lottie/onboard3.json')} autoPlay loop />,
            title: 'Master Topics Faster',
            subtitle: 'Review notes, try drills, and use flashcards on available topics.',
          },
        ]}
      />
    </SafeAreaView>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
  },
  animation: {
    height: hp('50%'),
    width: wp('70%'),
  },
  onboardingContainer: {
    paddingHorizontal: wp('8%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: hp('3%'),
    color: Colors.fontprimary,
    fontFamily: Fonts.primary,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: hp('2%'),
    color: Colors.fontsecondary,
    fontFamily: Fonts.secondary,
    textAlign: 'center',
    paddingHorizontal: wp('5%'),
  },
  commandButton: {
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('5%'),
    borderRadius: 25,
  },
  commandButtonText: {
    fontSize: hp('2%'),
    color: Colors.fontprimary,
    fontFamily: Fonts.secondary,
  },
  doneButton: {
    backgroundColor: Colors.fontprimary,
    marginRight: wp('4%'),
  },
  nextButton: {
    backgroundColor: Colors.fontprimary,
    marginRight: wp('4%'),
  },
  skipButton: {
    backgroundColor: '#cccccc',
    marginLeft: wp('4%'),
  },
  dot: {
    height: 6,
    width: 6,
    borderRadius: 6,
    backgroundColor: '#cccccc',
    marginHorizontal: wp('1%'),
  },
  activeDot: {
    width: 15,
    backgroundColor: Colors.fontprimary,
  },
});

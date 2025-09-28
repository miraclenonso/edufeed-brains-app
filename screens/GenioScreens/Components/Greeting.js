import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Fonts from '../../../themes/font';
import Colors from '../../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Greeting = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back, Miracle!</Text>
      <Text style={styles.subtitle}>What would you like to ask today?</Text>
    </View>
  );
};

export default Greeting;

const styles = StyleSheet.create({
  container: {
    marginTop: hp('11%'), // More responsive top margin
    paddingHorizontal: wp('8%'), // Add horizontal padding
    alignItems: 'center',
  },
  title: {
    fontFamily: Fonts.primary, // Consider using a primary font for titles
    fontSize: wp('6%'), // Responsive font size
    fontWeight: '600', // Semi-bold for better readability
    color: Colors.fontprimary,
    textAlign: 'center',
    marginBottom: hp('1%'), // Add spacing between title and subtitle
    lineHeight: hp('3.5%'), // Better line height calculation
  },
  subtitle: {
    fontFamily: Fonts.secondary,
    fontSize: wp('4.5%'), // Slightly smaller than title
    color: Colors.fontsecondary, // Consider using secondary color for subtitle
    textAlign: 'center',
    lineHeight: hp('2.8%'),
    opacity: 0.8, // Slightly transparent for visual hierarchy
    paddingHorizontal: wp('5%'), // Add padding to prevent text from touching edges
  },
});
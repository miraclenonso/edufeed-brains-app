import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Fonts from '../../../../themes/font';
import Colors from '../../../../themes/colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const Description = ({subject}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        How do you want to learn {subject}?
      </Text>
      <Text style={styles.subText}>
        Choose from the available resources below to study your way.
      </Text>
    </View>
  );
};

export default Description;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp('5%'),
    paddingVertical: wp('2%'),
    marginBottom: wp('3%'),
    alignItems: 'center',
    textAlign: 'center',
  },
  text: {
    fontSize: wp('4.5%'),
    color: Colors.fontprimary,
    fontFamily: Fonts.primary,
    textAlign: 'center',
    marginBottom: wp('1%'),
  },
  subText: {
    fontSize: wp('3.8%'),
    color: Colors.fontsecondary,
    fontFamily: Fonts.secondary,
    textAlign: 'center',
  },
});
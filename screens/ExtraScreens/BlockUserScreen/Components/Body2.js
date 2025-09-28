import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Fonts from '../../../../themes/font';
import Colors from '../../../../themes/colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const Body2 = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Access Denied
      </Text>
      <Text style={styles.subText}>
      Your account has been restricted due to a violation of our community guidelines.
      </Text>
    </View>
  );
};

export default Body2;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp('5%'),
    paddingVertical: wp('2%'),
    marginBottom: wp('10%'),
    marginTop: wp('20%'),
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
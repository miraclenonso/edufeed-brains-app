import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Fonts from '../../../../themes/font'
import Colors from '../../../../themes/colors'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Header = () => {
  return (
    <View style={styles.mainBG}>
      <Text style={styles.titleTXT}>Topic Drill</Text>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  titleTXT: {
    color: Colors.fontprimary,
    fontFamily: Fonts.primary,
    fontSize: wp("5.3%"),
  },
  mainBG: {
    marginBottom: wp("10%"),
  }
})

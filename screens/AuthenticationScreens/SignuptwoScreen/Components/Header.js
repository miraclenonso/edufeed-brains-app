import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Fonts from '../../../../themes/font'
import Colors from '../../../../themes/colors'
import { widthPercentageToDP as wp, heightPercentageToDP as hp,} from 'react-native-responsive-screen'

const Header = () => {
  return (
    <View>
        <View style={styles.header}>
            <Text style={styles.headerText}>One Last Step!</Text>
        </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  header: {
      marginBottom: hp('6%'),
  },
  headerText: {
      fontSize: wp('7%'),
      color: Colors.fontprimary,fontFamily: Fonts.primary,
  },
})
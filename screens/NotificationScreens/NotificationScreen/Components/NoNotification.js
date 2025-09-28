import { StyleSheet, Text, View } from 'react-native'
import LottieView from 'lottie-react-native'
import React from 'react'
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const NoNotification = () => {
  return (
    <View style={styles.mainBG}>
        <LottieView style={styles.noNotLotIcon} source={require("../../../../assets/lottie/no-notification.json")} autoPlay loop/>
      <Text style={styles.noNotTxt}>Oops! No notification yet</Text>
    </View>
  )
}

export default NoNotification

const styles = StyleSheet.create({
    mainBG: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    noNotLotIcon: {
        height: wp("50%"),
        width: wp("50%"),
    },
    noNotTxt: {
        fontFamily: Fonts.secondary,
        color: Colors.fontsecondary,
        fontSize: wp("3.8%"),
        textAlign: 'center',
        marginTop: wp("-5"),
        marginBottom: wp("15%"),
    }
})
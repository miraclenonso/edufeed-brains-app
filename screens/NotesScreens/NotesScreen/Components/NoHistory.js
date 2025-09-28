import { StyleSheet, Text, View } from 'react-native'
import LottieView from 'lottie-react-native'
import React from 'react'
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const NoHistory = () => {
  return (
    <View style={styles.mainBG}>
        <LottieView style={styles.noNotLotIcon} source={require("../../../../assets/lottie/no-content.json")} autoPlay loop = {false} />
      <Text style={styles.noNotTxt}>No history available yet.</Text>
    </View>
  )
}

export default NoHistory

const styles = StyleSheet.create({
    mainBG: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: wp("13%"),
    },
    noNotLotIcon: {
        height: wp("45%"),
        width: wp("45%"),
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
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LottieView from 'lottie-react-native'
import { widthPercentageToDP as wp, heightPercentageToDP as hp, } from 'react-native-responsive-screen'


const Body1 = () => {
  return (
    <View style={styles.mainBG}>
      <LottieView style={styles.noInternet} source={require("../../../../assets/lottie/no-internet.json")} autoPlay loop = {true} />
    </View>
  )
}

export default Body1

const styles = StyleSheet.create({
    mainBG: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    noInternet: {
        height: wp("45%"),
        width: wp("45%"),
        },
})
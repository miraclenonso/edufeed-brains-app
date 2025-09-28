import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LottieView from 'lottie-react-native'
import Colors from '../../../../themes/colors'
import { widthPercentageToDP as wp, heightPercentageToDP as hp, } from 'react-native-responsive-screen'

const Loading = () => {
  return (
    <View style={styles.mainBG}>
      <LottieView 
        style={{width: wp('13%'), height: wp('13%')}} 
        source={require("../../../../assets/lottie/loading-mcq.json")} 
        autoPlay 
        loop 
      />
    </View>
  )
}

export default Loading

const styles = StyleSheet.create({
    mainBG: {
        flex: 1,
        backgroundColor: Colors.bgprimary,
        justifyContent: 'center',
        alignItems: 'center',
    }
})
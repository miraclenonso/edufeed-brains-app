import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import Colors from '../../../themes/colors';
import Fonts from '../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Header = () => {
  return (
    <View style={styles.BG}>
      <View style={styles.genioICONUI}>
        <Image style={styles.genioICON} source={require('../../../assets/images/OtherIcons/genio-white.png')}/>
      </View>
      <View style={styles.txtUI}>
        <Text style={styles.titleTxt}>Ask Genio</Text>
        <Text style={styles.descriptionTxt}>powered by AI</Text>
      </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
    genioICON: {
        width: wp("6%"),
        height: wp("6%"),
        resizeMode: 'cover',
    },
    BG: {
        display: 'flex',
        flexDirection: 'row',
    },
    genioICONUI: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#516AAD',
        width: wp("12%"),
        height: wp("12%"),
        borderRadius: 30,
        marginRight: 5,
    },
    titleTxt: {
        color: Colors.fontsecondary,
        fontSize: wp("4%"),
        fontFamily: Fonts.primary,
    },
    descriptionTxt: {
        color: Colors.fontsecondary,
        fontSize: wp("3.2%"),
        fontFamily: Fonts.secondary
    },
    txtUI: {
        justifyContent: 'center',
        alignContent: 'center',
    }
})
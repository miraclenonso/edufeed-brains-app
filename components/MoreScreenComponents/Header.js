import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import React from 'react'
import Fonts from '../../themes/font';
import Colors from '../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Header = ({navigation}) => {
  return (
    <View style={styles.mainBG}>
      <View>
        <Image style={styles.profilePic} source={{uri : 'https://iili.io/3p12kyQ.md.jpg'}} />
      </View>
      <View style={styles.secondUI}>
        <View>
            <Text style={styles.nameTXT}>Miracle Nonso</Text>
        </View>
        <Pressable onPress={()=> navigation.navigate("ProfileScreen")} style={styles.subtwoUI}>
            <Text style={styles.viewProfileTXT}>View Profile</Text>
            <Image style={styles.arrowICON} source={require('../../images/right-arrow.png')}/>
        </Pressable>
      </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
    profilePic: {
        height: wp("14%"),
        width: wp("14%"),
        borderRadius: 40,
    },
    mainBG: {
        display: 'flex',
        flexDirection: 'row',
    },
    secondUI: {
        justifyContent: 'center',
        marginLeft: 7,
    },
    nameTXT: {
        fontFamily: Fonts.primary,
        fontSize: wp('5%'),
        color: Colors.fontprimary,
    },
    viewProfileTXT: {
        fontFamily: Fonts.secondary,
        fontSize: wp('4%'),
        color: Colors.orangespecial,
    },
    arrowICON: {
        height: wp("5.5%"),
        width: wp("5.5%"),
        tintColor: Colors.orangespecial,
        resizeMode: 'cover',
    },
    subtwoUI: {
        display: 'flex',
        flexDirection: 'row',
    }
})
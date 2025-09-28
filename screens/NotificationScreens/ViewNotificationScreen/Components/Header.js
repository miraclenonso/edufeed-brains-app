import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Fonts from '../../../../themes/font';
import Colors from '../../../../themes/colors';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const Header = ({navigation}) => {
  return (
    <View style={styles.allsections}>
      <View style={styles.sectionOne}>
        <Pressable onPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            navigation.navigate('HomeScreen');
          }}}>
          <Image style={styles.iconUI} source={require("../../../../assets/images/OtherIcons/arrow-left.png")}/>
        </Pressable>
      </View>
    </View>
  )
}

export default Header;

const styles = StyleSheet.create({
    iconUI: {
        height: wp("10%"),
        width: wp("10%"),
        tintColor: Colors.fontprimary,
        resizeMode: 'contain',
    },
    sectionOne: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    dropdowniconUI: {
        height: wp("6%"),
        width: wp("6%"),
        tintColor: 'white',
        resizeMode: 'contain',
    },
    txtTwoUI: {
        color: 'white',
        fontFamily: Fonts.secondary,
        fontSize: wp("3.5%"),
        marginLeft: wp("3%"),
        paddingVertical: 3.5,
    },
    allsections: {
       display: 'flex',
       flexDirection: 'row',
       alignItems: 'center',
       justifyContent: 'space-between',
    },
})
import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import React from 'react'
import Fonts from '../../themes/font';
import Colors from '../../themes/colors';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const Header = ({name, navigation}) => {

  nextNotificationScreen = () => {
    navigation.navigate("NotificationScreen");
  };

  return (
    <View>
      <View style={styles.theUI}>
        <View>
          <Text style={styles.nameTxt}>Hi, {name}!</Text>
        </View>
        <Pressable onPress={nextNotificationScreen}>
          <Image style={styles.iconNotification} source={require("../../images/notification-icon.png")}/>
        </Pressable>
      </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  nameTxt: {
    fontSize: hp("2.8%"),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
  },
  iconNotification: {
    width: wp('6%'),
    height: hp('6%'),
    resizeMode: 'contain',
    tintColor: Colors.fontsecondary,
  },
  theUI: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  }
})
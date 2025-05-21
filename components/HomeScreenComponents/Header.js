import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import React from 'react'
import Fonts from '../../themes/font';
import Colors from '../../themes/colors';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const Header = ({name, navigation}) => {

  const nextNotificationScreen = () => {
    navigation.navigate("NotificationScreen");
  };

  return (
    <View>
      <View style={styles.theUI}>
        <View style={styles.nameSection}>
          <Text style={styles.nameTxt}>Hi, {name}!</Text>
          <Text style={styles.classTxt}>Basic 5</Text>
        </View>
        <Pressable onPress={nextNotificationScreen}>
          <Image
            style={styles.iconNotification}
            source={require("../../images/notification-icon.png")}
          />
        </Pressable>
      </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  theUI: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nameSection: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  nameTxt: {
    fontSize: hp("2.5%"),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
  },
  classTxt: {
    fontSize: hp("1.6%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
    marginTop: hp("0.2%"),
  },
  iconNotification: {
    width: wp('6.3%'),
    height: hp('6.3%'),
    resizeMode: 'contain',
    tintColor: Colors.fontsecondary,
  },
});

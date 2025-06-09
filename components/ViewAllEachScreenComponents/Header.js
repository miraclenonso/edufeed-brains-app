import {
  Pressable,
  StyleSheet,
  Text,
  Image,
  View,
} from 'react-native'
import React from 'react'
import Fonts from '../../themes/font'
import Colors from '../../themes/colors'
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen'
import FastImage from 'react-native-fast-image'

const Header = ({ navigation, subject, imageUrl }) => {
  return (
    <View style={styles.mainBG}>
      <View style={styles.allsections}>
        <View style={styles.sectionOne}>
          <Pressable onPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else {
              navigation.navigate('HomeScreen');
            }
          }}>
            <Image
              style={styles.iconUI}
              source={require('../../images/arrow-left.png')}
            />
          </Pressable>

          {/* 👇 Subject Icon and Title */}
          <View style={styles.titleContainer}>
            <FastImage
              source={{ uri: imageUrl }}
              style={styles.subjectIcon}
              resizeMode={FastImage.resizeMode.cover}
            />
            <Text style={styles.txtOneUI}>{subject}</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  iconUI: {
    height: wp('10%'),
    width: wp('10%'),
    tintColor: Colors.fontprimary,
    resizeMode: 'contain',
  },
  txtOneUI: {
    color: Colors.fontprimary,
    fontFamily: Fonts.primary,
    fontSize: wp('5.5%'),
    marginLeft: wp('3%'),
  },
  sectionOne: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: wp('3%'),
  },
  subjectIcon: {
    width: wp('8%'),
    height: wp('8%'),
    borderRadius: wp('4%'), // makes it a perfect circle
    resizeMode: 'cover',
    marginRight: wp('2%'),
  },
  allsections: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mainBG: {
    marginBottom: wp("10%"),
  }
})
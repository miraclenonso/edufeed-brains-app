import { Pressable, StyleSheet, Text, View, Image } from 'react-native'
import React, { useState, useRef } from 'react'
import Fonts from '../../../../themes/font'
import Colors from '../../../../themes/colors'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'

const Header = ({ navigation, title }) => {

  return (
      <View style={styles.allsections}>
        <View style={styles.sectionOne}>
          <Pressable onPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else {
              navigation.navigate('HomeScreen');
            }}}>
            <Image
              style={styles.iconUI}
              source={require('../../../../assets/images/OtherIcons/arrow-left.png')}
            />
          </Pressable>
          <View>
            <Text numberOfLines={1} ellipsizeMode='tail'  style={styles.txtOneUI}>{title}</Text>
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
    width: wp('60%'),
  },
  sectionOne: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  allsections: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  container: {
    paddingHorizontal: 24,
    backgroundColor: 'transparent',
  },
})

import { Image, Pressable, StyleSheet, Text, View, Animated } from 'react-native'
import React, { useRef } from 'react'
import Fonts from '../../themes/font'
import Colors from '../../themes/colors'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'


const Header = ({ navigation, onFilterPress }) => {

  const scaleAnim = useRef(new Animated.Value(1)).current

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start()
  }

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start()
  }

  return (
    <View>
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
              source={require('../../images/arrow-left.png')}
            />
          </Pressable>
          <View>
            <Text style={styles.txtOneUI}>Flash Cards</Text>
          </View>
        </View>

        {/* Animated Forum Button */}
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Pressable
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            onPress={onFilterPress}
            style={styles.sectionTwo}
          >
            <Text style={styles.txtTwoUI}>Filter</Text>
            <Image
              style={styles.dropdowniconUI}
              source={require('../../images/caret-down.png')}
            />
          </Pressable>
        </Animated.View>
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
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdowniconUI: {
    height: wp('6%'),
    width: wp('6%'),
    tintColor: 'white',
    resizeMode: 'contain',
  },
  sectionTwo: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.fontprimary,
    width: wp('23%'),
    paddingVertical: 1.5,
    borderRadius: 8,
  },
  txtTwoUI: {
    color: 'white',
    fontFamily: Fonts.secondary,
    fontSize: wp('3.5%'),
    marginLeft: wp('3%'),
    paddingVertical: 3.5,
  },
  allsections: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
})

import { Image, Pressable, StyleSheet, Text, View, Animated } from 'react-native'
import React, { useRef } from 'react'
import Fonts from '../../themes/font'
import Colors from '../../themes/colors'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'


const Header = ({ navigation }) => {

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
  allsections: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
})

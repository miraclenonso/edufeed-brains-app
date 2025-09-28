import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import React from 'react'
import Fonts from '../../../../themes/font'
import Colors from '../../../../themes/colors'
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen'

const Header = ({ navigation, Subject, openModal }) => {

  const onPressOut = () => {
    openModal();
  };

  return (
    <View style={styles.mainBG}>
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
            <Text style={styles.txtOneUI}>{Subject} Syllabus</Text>
          </View>
        </View>

        {/* Added info icon here */}
        <Pressable onPress={onPressOut} >
          <Image
            style={styles.infoIcon}
            source={require('../../../../assets/images/OtherIcons/info-icon-2.png')}
          />
        </Pressable>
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
  infoIcon: {
    height: wp('5%'),
    width: wp('5%'),
    tintColor: Colors.fontsecondary,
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
  mainBG: {
    marginBottom: wp("3%"),
  }
})
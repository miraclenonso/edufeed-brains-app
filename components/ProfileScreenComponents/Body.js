import { StyleSheet, Text, View, Image, Pressable, Animated } from 'react-native'
import React, { useRef } from 'react'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'
import Colors from '../../themes/colors'
import Fonts from '../../themes/font'

const Body = () => {

    const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      friction: 3,
      tension: 40,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 3,
      tension: 40,
    }).start();
  };

  return (
    <View style={styles.mainBG}>
      <View style={styles.profilePicUI}>
        <Image
          style={styles.profilePic}
          source={{ uri: 'https://iili.io/3p12kyQ.md.jpg' }}
        />
        <Text style={styles.nameText}>Miracle Nonso</Text>
        <Text style={styles.subText}>Student | UTME Candidate</Text>
      </View>

      <View style={styles.sectionUI}>

        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/profile-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Username</Text>
            <Text style={styles.sectionText}>miracle_nonso</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/info-icon.png')} />
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/class-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Class Level</Text>
            <Text style={styles.sectionText}>Exam Prep</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/info-icon.png')} />
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/share-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Exam Type</Text>
            <Text style={styles.sectionText}>UTME</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/info-icon.png')} />
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/gender-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Gender</Text>
            <Text style={styles.sectionText}>Male</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/info-icon.png')} />
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/email.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Email</Text>
            <Text style={styles.sectionText}>miraclenonso@example.com</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/info-icon.png')} />
        </View>
      </View>

      {/* Logout Button */}
      <Pressable
      onPressIn={onPressIn}
      onPressOut={onPressOut}
    >
      <Animated.View style={[styles.logoutButton, { transform: [{ scale: scaleAnim }] }]}>
        <Text style={styles.logoutText}>Logout</Text>
      </Animated.View>
    </Pressable>
    </View>
  )
}

export default Body

const styles = StyleSheet.create({
  mainBG: {
    marginTop: wp("10%"),
  },
  profilePicUI: {
    alignItems: 'center',
    marginBottom: wp('5%'),
  },
  profilePic: {
    height: wp("22%"),
    width: wp("22%"),
    borderRadius: 50,
  },
  nameText: {
    fontSize: wp("5%"),
    fontFamily: Fonts.bold,
    color: Colors.fontprimary,
    marginTop: wp("3%"),
  },
  subText: {
    fontSize: wp("3.8%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    marginTop: wp("1%"),
  },
  sectionUI: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    paddingVertical: wp('4%'),
    paddingHorizontal: wp('4%'),
    marginBottom: wp('3%'),
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: wp('2%'),
  },
  sectionTextContainer: {
    flex: 1,
  },
  labelText: {
    fontSize: wp('3.2%'),
    fontFamily: Fonts.secondary,
    color: '#888',
  },
  sectionText: {
    fontSize: wp('4.3%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  },
  icon: {
    width: wp('5.5%'),
    height: wp('5.5%'),
    tintColor: Colors.fontprimary,
    marginRight: wp('4%'),
  },
  arrowIcon: {
    width: wp('4.5%'),
    height: wp('4.5%'),
    tintColor: '#CDCDCD',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: wp('1.5%'),
    marginLeft: wp('10%'),
  },
  logoutButton: {
    backgroundColor: Colors.orangespecial,
    borderRadius: wp('2%'),
    paddingVertical: wp('2.5%'),
    marginTop: wp('5%'),
    alignItems: 'center',
    width: '35%',
  },
  logoutText: {
    color: '#fff', // red text
    fontSize: wp('4.5%'),
    fontFamily: Fonts.secondary,
  },
})

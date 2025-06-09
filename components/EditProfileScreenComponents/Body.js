import { StyleSheet, Text, View, Image, TextInput, Animated, Pressable, PanResponder, TouchableOpacity, Dimensions } from 'react-native'
import React, { useState, useRef } from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import Colors from '../../themes/colors'
import Fonts from '../../themes/font'
import Header from './Header'

const Body = ({navigation}) => {
  const [username, setUsername] = useState('miracle_nonso');
  const [name, setName] = useState('Miracle Nonso');
  const [gender, setGender] = useState('Male');

  // Get screen height
  const screenHeight = Dimensions.get('window').height;

  // FOR THE BOTTOM SHEET
  const [isVisible, setIsVisible] = useState(false);
  const translateY = useRef(new Animated.Value(screenHeight)).current;

  // PanResponder for dragging the bottom sheet
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gesture) => {
        if (gesture.dy > 0) {
          translateY.setValue(gesture.dy);
        }
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dy > 50 || gesture.vy > 0.5) {
          closeSheet();
        } else {
          openSheet();
        }
      },
    })
  ).current;

  // Open Sheet Animation
  const openSheet = () => {
    setIsVisible(true);
    Animated.spring(translateY, {
      toValue: 0,
      damping: 15,
      stiffness: 120,
      useNativeDriver: true,
    }).start();
  };

  // Close Sheet Animation
  const closeSheet = () => {
    Animated.timing(translateY, {
      toValue: screenHeight,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setIsVisible(false));
  };

  const handleGenderSelect = (selectedGender) => {
    setGender(selectedGender);
    closeSheet();
  };

  return (
    <View style={styles.mainBG}>
      <Header navigation={navigation}/>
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
            <Text style={styles.sectionText}>{username}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionRow}> 
          <Image style={styles.icon} source={require('../../images/name-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Name</Text>
            <TextInput
              style={[styles.sectionText, { paddingVertical: 0, paddingHorizontal: 0, paddingTop: 0, paddingBottom: 0, marginTop: 0, marginLeft: 0 }]}
              value={name}
              onChangeText={setName}
              underlineColorAndroid="transparent"
              placeholderTextColor={Colors.fontprimary}
            />
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/edit-icon.png')} />
        </View>

        <View style={styles.divider} />

        <TouchableOpacity onPress={openSheet} style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/gender-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Gender</Text>
            <Text style={styles.sectionText}>{gender}</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/edit-icon.png')} />
        </TouchableOpacity>
      </View>

      {/* Bottom Sheet */}
      {isVisible && (
        <>
          <Pressable style={styles.overlay} onPress={closeSheet} />
          <Animated.View
            style={[
              styles.bottomSheet,
              {
                transform: [{ translateY }],
              },
            ]}
          >
            <View style={styles.dragHandleContainer} {...panResponder.panHandlers}>
              <View style={styles.dragHandle} />
            </View>
            
            <TouchableOpacity 
              style={styles.option} 
              onPress={() => handleGenderSelect('Male')}
            >
              <Text style={styles.optionText}>Male</Text>
            </TouchableOpacity>
            
            <View style={styles.optionDivider} />
            
            <TouchableOpacity 
              style={styles.option} 
              onPress={() => handleGenderSelect('Female')}
            >
              <Text style={styles.optionText}>Female</Text>
            </TouchableOpacity>
            
          </Animated.View>
        </>
      )}
    </View>
  )
}

export default Body

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    paddingTop: wp("1.5%"),
    paddingHorizontal: wp("6%"),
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

  // Bottom Sheet Styles
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    flex: 1,
  },
  bottomSheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: wp('5%'),
    borderTopRightRadius: wp('5%'),
    paddingHorizontal: wp('5%'),
    paddingBottom: hp('5%'),
    paddingTop: hp('2%'),
  },
  dragHandleContainer: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: hp('1%'),
  },
  dragHandle: {
    width: wp('15%'),
    height: hp('0.5%'),
    backgroundColor: '#ccc',
    borderRadius: wp('0.5%'),
  },
  option: {
    paddingVertical: hp('2%'),
    width: '100%',
  },
  optionText: {
    fontSize: wp('4.2%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    textAlign: 'center',
  },
  optionDivider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    width: '100%',
  },
})
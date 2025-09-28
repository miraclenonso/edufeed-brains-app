import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'
import Colors from '../../../../themes/colors'
import Fonts from '../../../../themes/font'

const PreviousNext = ({ onNext, onPrevious, hideBackButton, hideNextButton }) => {
  return (
    <View style={styles.mainBG}>
      {!hideBackButton && (
        <Pressable style={styles.firstUI} onPress={onPrevious}>
          <Image style={styles.ICON} source={require("../../../../assets/images/OtherIcons/left-arrow.png")} />
          <Text style={styles.TXT}>BACK</Text>
        </Pressable>
      )}

      {/* Styled Solution Button */}
      <View style={styles.middleContainer}>
        <Pressable style={styles.middleUI} onPress={() => global.openExplanationSheet?.()}>
          <Text style={styles.solutionTXT}>VIEW EXPLANATION</Text>
        </Pressable>
      </View>

      <View style={styles.secondUI} />
      {!hideNextButton && (
        <Pressable style={styles.thirdUI} onPress={onNext}>
          <Text style={styles.TXT}>NEXT</Text>
          <Image style={styles.ICON} source={require("../../../../assets/images/OtherIcons/right-arrow.png")} />
        </Pressable>
      )}
    </View>
  );
};

export default PreviousNext

const styles = StyleSheet.create({
  ICON: {
    width: wp("7%"),
    height: wp("7%"),
    tintColor: Colors.fontprimary,
    resizeMode: 'cover',
  },
  mainBG: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: wp("1%"),
    marginHorizontal: wp("1%"),
    paddingHorizontal: wp('4%'),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  secondUI: {
    flex: 1,
  },
  firstUI: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thirdUI: {
     display: 'flex',
     flexDirection: 'row',
     alignItems: 'center',
     justifyContent: 'center',
  },
  middleContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  middleUI: {
    backgroundColor: Colors.orangespecial,
    paddingVertical: wp("1.5%"),
    paddingHorizontal: wp("4%"),
    borderRadius: wp("1.5%"),
  },
  TXT: {
     fontSize: wp("3.8%"),
     fontFamily: Fonts.secondary,
     color: Colors.fontprimary,
  },
  solutionTXT: {
    fontSize: wp("3%"),
    fontFamily: Fonts.secondary,
    color: '#ffffff',
  },
});
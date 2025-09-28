import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'
import Colors from '../../../../themes/colors'
import Fonts from '../../../../themes/font'

const PreviousNext = ({ onNext, onPrevious, currentIndex = 1, totalQuestions = 40 }) => {
  return (
    <View style={styles.mainBG}>
      {currentIndex > 1 && (
        <Pressable style={styles.firstUI} onPress={onPrevious}>
          <Image style={styles.ICON} source={require("../../../../assets/images/OtherIcons/left-arrow.png")} />
          <Text style={styles.TXT}>BACK</Text>
        </Pressable>
      )}
      <View style={styles.secondUI} />
      {currentIndex < totalQuestions && (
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
  TXT: {
    fontSize: wp("3.8%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  }
});

import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'
import Colors from '../../themes/colors'
import Fonts from '../../themes/font'

const PreviousNext = ({ onNext, onPrevious }) => {
  return (
    <View style={styles.mainBG}>
      <Pressable style={styles.firstUI} onPress={onPrevious}>
        <Image style={styles.ICON} source={require("../../images/left-arrow.png")} />
        <Text style={styles.TXT}>Previous</Text>
      </Pressable>
      <View style={styles.secondUI} />
      <Pressable style={styles.thirdUI} onPress={onNext}>
        <Text style={styles.TXT}>Next</Text>
        <Image style={styles.ICON} source={require("../../images/right-arrow.png")} />
      </Pressable>
    </View>
  );
};

export default PreviousNext

const styles = StyleSheet.create({
    ICON: {
        width: wp("6%"),
        height: wp("6%"),
        tintColor: Colors.fontprimary,
        resizeMode: 'cover',
    },
    mainBG: {
        display: 'flex',
        flexDirection: 'row',
        marginBottom: wp("1%"),
    },
    secondUI: {
        flex: 1,
    },
    firstUI: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    thirdUI: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    TXT: {
        fontSize: wp("4.2%"),
        fontFamily: Fonts.secondary,
        color: Colors.fontprimary,
    }
})
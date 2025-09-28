import { StyleSheet, Text, View, Pressable, Animated } from 'react-native';
import React, { useRef } from 'react';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const ClassesHI = ({ selectedSemester, sendData }) => {

  // Create animation refs for each button
  const scaleRefs = {
    '1st Sem': useRef(new Animated.Value(1)).current,
    '2nd Sem': useRef(new Animated.Value(1)).current,
  };

  // Handle press in animation
  const pressIn = (scaleRef) => {
    Animated.spring(scaleRef, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  // Handle press out animation and update selection
  const pressOut = (scaleRef, label) => {
    Animated.spring(scaleRef, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
    sendData(label);
  };

  // Render each button
  const renderButton = (label) => {
    const scaleRef = scaleRefs[label];

    return (
      <Pressable
        key={label}
        onPressIn={() => pressIn(scaleRef)}
        onPressOut={() => pressOut(scaleRef, label)}
      >
        <Animated.View
          style={[
            selectedSemester === label ? styles.buttonClicked : styles.buttonUnclicked,
            { transform: [{ scale: scaleRef }] },
          ]}
        >
          <Text style={selectedSemester === label ? styles.textClicked : styles.textUnclicked}>
            {label}
          </Text>
        </Animated.View>
      </Pressable>
    );
  };

  return (
    <View style={styles.mainBG}>
      <View style={styles.mainBtnUI}>
        {['1st Sem', '2nd Sem'].map(renderButton)}
      </View>
    </View>
  );
};

export default ClassesHI;

const styles = StyleSheet.create({
  mainBtnUI: {
    flexDirection: 'row',
    gap: wp("3.5%"),
  },
  mainBG: {
    marginTop: hp("3%"),
  },
  buttonClicked: {
    backgroundColor: Colors.fontprimary,
    borderRadius: 9,
    paddingHorizontal: wp("4%"),
    paddingVertical: hp("1.3%"),
  },
  buttonUnclicked: {
    backgroundColor: "#cccccc",
    borderRadius: 9,
    paddingHorizontal: wp("4%"),
    paddingVertical: hp("1.3%"),
  },
  textClicked: {
    color: Colors.bgprimary,
    fontSize: wp("2.5%"),
    fontFamily: Fonts.primary,
    textAlign: "center",
    opacity: 0.6,
  },
  textUnclicked: {
    color: Colors.fontprimary,
    fontSize: wp("2.5%"),
    fontFamily: Fonts.primary,
    textAlign: "center",
    opacity: 0.6,
  },
});

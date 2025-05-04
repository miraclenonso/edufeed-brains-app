import { StyleSheet, Text, View, Image, Animated, Pressable } from 'react-native';
import React, { useRef } from 'react';
import Fonts from '../../themes/font';
import Colors from '../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const QuickAccess = ({ navigation }) => {
  // Create references for each button
  const scaleRef1 = useRef(new Animated.Value(1)).current;
  const scaleRef2 = useRef(new Animated.Value(1)).current;
  const scaleRef3 = useRef(new Animated.Value(1)).current;
  const scaleRef4 = useRef(new Animated.Value(1)).current;

  const pressIn = (scaleRef) => {
    Animated.spring(scaleRef, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = (scaleRef) => {
    Animated.spring(scaleRef, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.mainUI}>
      <View>
        <Text style={styles.QuickAccessTxt}>Quick Access</Text>
      </View>

      <View style={styles.sectionsUI}>
        <Pressable
          onPress={() => navigation.navigate("NotesScreen")}
          onPressIn={() => pressIn(scaleRef1)}
          onPressOut={() => pressOut(scaleRef1)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#E97051', transform: [{ scale: scaleRef1 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../images/notes-icon-2.png")} />
            <Text style={styles.sectionText}>NOTES</Text>
          </Animated.View>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate("GenioScreen")}
          onPressIn={() => pressIn(scaleRef2)}
          onPressOut={() => pressOut(scaleRef2)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#516AAD', transform: [{ scale: scaleRef2 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../images/genio-white.png")} />
            <Text style={styles.sectionText}>GENIO</Text>
          </Animated.View>
        </Pressable>
      </View>

      <View style={styles.sectionsUI}>
        <Pressable
          onPress={() => navigation.navigate("PracticeScreen")}
          onPressIn={() => pressIn(scaleRef3)}
          onPressOut={() => pressOut(scaleRef3)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#FDA863', transform: [{ scale: scaleRef3 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../images/exampractice-icon-2.png")} />
            <Text style={styles.sectionText}>EXAM PRACTICE</Text>
          </Animated.View>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate("FlashcardScreen")}
          onPressIn={() => pressIn(scaleRef4)}
          onPressOut={() => pressOut(scaleRef4)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#68BC98', transform: [{ scale: scaleRef4 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../images/flash-cards-icons.png")} />
            <Text style={styles.sectionText}>FLASH CARDS</Text>
          </Animated.View>
        </Pressable>
      </View>
    </View>
  );
};

export default QuickAccess;

const styles = StyleSheet.create({
  QuickAccessTxt: {
    color: Colors.fontprimary,
    fontFamily: Fonts.primary,
    fontSize: wp("3.5%"),
  },
  mainUI: {
    marginTop: hp("3%"),
    flex: 1,
    marginHorizontal: wp("1%"),
  },
  sectionsUI: {
    marginTop: hp("3%"),
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp("-1%"),
  },
  eachsectionUI: {
    width: wp("42%"),
    height: hp("10%"),
    borderRadius: 15,
    position: 'relative',
    padding: wp("2%"),
    justifyContent: 'center',
  },
  iconUI: {
    width: wp("6%"),
    height: wp("6%"),
    position: 'absolute',
    top: wp("3%"),
    left: wp("3%"),
  },
  sectionText: {
    position: 'absolute',
    bottom: wp("2%"),
    right: wp("2.5%"),
    color: '#fff',
    fontFamily: Fonts.secondary,
    fontSize: wp("3.5%"),
  },
});

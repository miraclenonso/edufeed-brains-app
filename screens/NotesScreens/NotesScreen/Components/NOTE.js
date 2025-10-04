import { StyleSheet, Text, View, Image, Animated, Pressable } from 'react-native';
import React, { useRef } from 'react';
import Fonts from '../../../../themes/font';
import Colors from '../../../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const NOTE = ({ navigation }) => {
  // Create references for each button
  const scaleRef1 = useRef(new Animated.Value(1)).current;
  const scaleRef2 = useRef(new Animated.Value(1)).current;
  const scaleRef3 = useRef(new Animated.Value(1)).current;
  const scaleRef4 = useRef(new Animated.Value(1)).current;
  const scaleRef5 = useRef(new Animated.Value(1)).current;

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

  const theClass = "UTME";

  return (
    <View style={styles.mainUI}>

      {theClass === "UTME" && ( //FormelyPrimaryAndJunior
        <>
        <View style={styles.sectionsUI}>
        <Pressable
          onPress={() => navigation.navigate("ViewNoteTopicsScreen", {title: "Chemistry"})}
          onPressIn={() => pressIn(scaleRef1)}
          onPressOut={() => pressOut(scaleRef1)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#FDA863', transform: [{ scale: scaleRef1 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/CHEMISTRY.png")} />
            <Text style={styles.sectionText}>CHEMISTRY</Text>
          </Animated.View>
        </Pressable>

        {/*<Pressable
          onPress={() => navigation.navigate("ViewNoteTopicsScreen", {title: "Physics"})}
          onPressIn={() => pressIn(scaleRef2)}
          onPressOut={() => pressOut(scaleRef2)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#799DFE', transform: [{ scale: scaleRef2 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/PHYSICS.png")} />
            <Text style={styles.sectionText}>PHYSICS</Text>
          </Animated.View>
        </Pressable>*/}
        </View>
        </>
      )}

      {theClass === "FORMER-UTME" && ( //FORMER UTME...REMOVED IT BECAUSE ONLY CHEM AND PHY NOTE WAS AVAILABLE FOR NOW
        <>
        <View style={styles.sectionsUI}>
        <Pressable
          onPress={() => navigation.navigate("ViewNoteTopicsScreen", {title: "Mathematics"})}
          onPressIn={() => pressIn(scaleRef1)}
          onPressOut={() => pressOut(scaleRef1)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#E97051', transform: [{ scale: scaleRef1 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/MATHEMATICS.png")} />
            <Text style={styles.sectionText}>MATHEMATICS</Text>
          </Animated.View>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate("ViewNoteTopicsScreen", {title: "English"})}
          onPressIn={() => pressIn(scaleRef2)}
          onPressOut={() => pressOut(scaleRef2)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#516AAD', transform: [{ scale: scaleRef2 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/ENGLISH.png")} />
            <Text style={styles.sectionText}>ENGLISH</Text>
          </Animated.View>
        </Pressable>
      </View>

      <View style={styles.sectionsUI}>
        <Pressable
          onPress={() => navigation.navigate("ViewNoteTopicsScreen", {title: "Chemistry"})}
          onPressIn={() => pressIn(scaleRef3)}
          onPressOut={() => pressOut(scaleRef3)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#FDA863', transform: [{ scale: scaleRef3 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/CHEMISTRY.png")} />
            <Text style={styles.sectionText}>CHEMISTRY</Text>
          </Animated.View>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate("ViewNoteTopicsScreen", {title: "Biology"})}
          onPressIn={() => pressIn(scaleRef4)}
          onPressOut={() => pressOut(scaleRef4)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#68BC98', transform: [{ scale: scaleRef4 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/BIOLOGY.png")} />
            <Text style={styles.sectionText}>BIOLOGY</Text>
          </Animated.View>
        </Pressable>
      </View>

      <View style={styles.sectionsUI}>
        <Pressable
          onPress={() => navigation.navigate("ViewNoteTopicsScreen", {title: "Physics"})}
          onPressIn={() => pressIn(scaleRef5)}
          onPressOut={() => pressOut(scaleRef5)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#799DFE', transform: [{ scale: scaleRef5 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/PHYSICS.png")} />
            <Text style={styles.sectionText}>PHYSICS</Text>
          </Animated.View>
        </Pressable>

        {/*
        <Pressable
          onPress={() => navigation.navigate("FlashcardScreen")}
          onPressIn={() => pressIn(scaleRef4)}
          onPressOut={() => pressOut(scaleRef4)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#68BC98', transform: [{ scale: scaleRef4 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/BIOLOGY.png")} />
            <Text style={styles.sectionText}>BIOLOGY</Text>
          </Animated.View>
        </Pressable>
        */}
        </View>
        </>
      )}

      {theClass === "HI" && (
        <>
        <View style={styles.sectionsUI}>
        <Pressable
          onPress={() => navigation.navigate("ViewNoteTopicsScreen", {title: "MATH 101"})}
          onPressIn={() => pressIn(scaleRef1)}
          onPressOut={() => pressOut(scaleRef1)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#E97051', transform: [{ scale: scaleRef1 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/MATHEMATICS.png")} />
            <Text style={styles.sectionText}>MATH 101</Text>
          </Animated.View>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate("ViewNoteTopicsScreen", {title: "MATH 161"})}
          onPressIn={() => pressIn(scaleRef2)}
          onPressOut={() => pressOut(scaleRef2)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#516AAD', transform: [{ scale: scaleRef2 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/STATISTICSMATH.png")} />
            <Text style={styles.sectionText}>MATH 161</Text>
          </Animated.View>
        </Pressable>
      </View>

      <View style={styles.sectionsUI}>
        <Pressable
          onPress={() => navigation.navigate("ViewNoteTopicsScreen", {title: "CSC 101"})}
          onPressIn={() => pressIn(scaleRef3)}
          onPressOut={() => pressOut(scaleRef3)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#FDA863', transform: [{ scale: scaleRef3 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/computer-icon.png")} />
            <Text style={styles.sectionText}>CSC 101</Text>
          </Animated.View>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate("ViewNoteTopicsScreen", {title: "CSC 131"})}
          onPressIn={() => pressIn(scaleRef4)}
          onPressOut={() => pressOut(scaleRef4)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#68BC98', transform: [{ scale: scaleRef4 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/computer-icon.png")} />
            <Text style={styles.sectionText}>CSC 131</Text>
          </Animated.View>
        </Pressable>
      </View>

      <View style={styles.sectionsUI}>

        {/*
        <Pressable
          onPress={() => navigation.navigate("PracticeScreen")}
          onPressIn={() => pressIn(scaleRef3)}
          onPressOut={() => pressOut(scaleRef3)}
        >
          <Animated.View
            style={[styles.eachsectionUI, { backgroundColor: '#799DFE', transform: [{ scale: scaleRef3 }] }]}
          >
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/computer-icon.png")} />
            <Text style={styles.sectionText}>PHYSICS</Text>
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
            <Image style={styles.iconUI} source={require("../../../../assets/images/SubjectsIcons/BIOLOGY.png")} />
            <Text style={styles.sectionText}>BIOLOGY</Text>
          </Animated.View>
        </Pressable>
        */}
        </View>
        </>
      )}
    </View>
  );
};

export default NOTE;

const styles = StyleSheet.create({
  mainUI: {
    marginTop: hp("3%"),
    flex: 1,
    marginHorizontal: wp("3%"),
  },
  sectionsUI: {
    marginTop: hp("3%"),
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp("-1%"),
  },
  eachsectionUI: {
    width: wp("40%"),
    height: hp("10%"),
    borderRadius: 11,
    position: 'relative',
    padding: wp("2%"),
    justifyContent: 'center',
  },
  iconUI: {
    width: wp("5%"),
    height: wp("5%"),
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

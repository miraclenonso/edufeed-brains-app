import { StyleSheet, Text, View, Pressable, Animated, ToastAndroid } from 'react-native';
import React, { useState, useRef } from 'react';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import BouncyCheckbox from "react-native-bouncy-checkbox";

const HI2 = ({ navigation, time, exam, mode, question }) => {
  const [selectedSubject, setSelectedSubject] = useState('');

  const institution = "LASU";
  const course = "Computer Science";
  const level = "100L";
  const semester = "1st Semester";

  let courses = [];

  if (institution == "LASU") {
    if (course == "Computer Science") {
      if (level == "100L") {
        if (semester == "1st Semester") {
          courses = [
            'CSC 101',
            'CSC 131',
            'CHEM 101',
            'BIO 101',
            'GNS 111',
            'MATH 101',
            'MATH 161',
            'PHY 101',
          ];
        } else if (semester == "2nd Semester") {
          courses = [
            'CSC 102',
            'CSC 104',
            'CHEM 112',
            'GNS 112',
            'GNS 104',
            'MATH 102',
            'PHY 102',
          ];
        }
      }
    }
  }

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handleSubjectSelection = (subject) => {
    if (selectedSubject === subject) {
      setSelectedSubject('');
    } else {
      setSelectedSubject(subject);
    }
  };

  const nextScreen = () => {
    if (selectedSubject) {
      navigation.navigate("ALLpreviewScreen", {
        mode: mode,
        time: time,
        time2: 'mins',
        exam: exam,
        question: question,
        mode: mode,
        level: "Higher Institution",
        selectedSubject: selectedSubject,
      });
    } else {
      ToastAndroid.show("Please select a course", ToastAndroid.SHORT);
    }
  };

  const isSubjectSelected = (subject) => {
    return selectedSubject === subject;
  };

  return (
    <View style={{ width: '100%' }}>
      <View>
        <Text style={styles.titleTXT}>Select one course</Text>
        <Text style={styles.titleTXT2}>Select just one course you would like to practice.</Text>

        <View style={styles.selectContainer}>
          {courses.map((subject, index) => (
            <BouncyCheckbox
              key={index}
              size={18}
              fillColor={Colors.orangespecial}
              unfillColor="#EDEDEE"
              text={subject}
              isChecked={isSubjectSelected(subject)}
              disableBuiltInState={true}
              textStyle={{
                textDecorationLine: 'none',
                color: Colors.fontprimary,
                fontFamily: Fonts.secondary,
              }}
              iconStyle={{ borderColor: "blue", borderRadius: 5 }}
              innerIconStyle={{ borderWidth: 2, borderRadius: 5 }}
              onPress={() => handleSubjectSelection(subject)}
              style={styles.cbs}
            />
          ))}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Pressable
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            onPress={nextScreen}
            style={styles.nextBtn}
          >
            <Text style={styles.nextText}>NEXT</Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
};

export default HI2;

const styles = StyleSheet.create({
  selectContainer: {
    backgroundColor: Colors.bgsecondary,
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingBottom: 15,
    borderWidth: 1,
    borderColor: '#CDCDCD',
    marginBottom: hp('3.5%'),
    marginHorizontal: wp("2%"),
  },
  titleTXT: {
    fontFamily: Fonts.primary,
    fontSize: wp('4%'),
    color: '#334858',
    opacity: 0.95,
    marginBottom: wp('3%'),
    paddingHorizontal: wp("1%"),
  },
  titleTXT2: {
    fontFamily: Fonts.secondary,
    fontSize: wp('3.8%'),
    color: '#334858',
    marginBottom: wp('3%'),
    paddingHorizontal: wp("1%"),
  },
  cbs: {
    marginTop: 15,
  },
  buttonContainer: {
    alignItems: 'flex-start',
    marginBottom: '25%',
    marginHorizontal: wp("2%"),
  },
  nextBtn: {
    backgroundColor: Colors.orangespecial,
    justifyContent: "center",
    alignItems: "center",
    width: wp('30%'),
    padding: 10,
    borderRadius: 7,
  },
  nextText: {
    color: Colors.bgsecondary,
    fontFamily: Fonts.primary,
  }
});
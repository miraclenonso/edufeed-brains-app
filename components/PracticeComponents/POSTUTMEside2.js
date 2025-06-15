import { StyleSheet, Text, View, Pressable, Animated, ToastAndroid } from 'react-native';
import React, { useState, useRef } from 'react';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import BouncyCheckbox from "react-native-bouncy-checkbox";

const POSTUTMEside2 = ({ modep, institution, navigation, timep }) => {
  const [selectedSubjects, setSelectedSubjects] = useState(['English Language']);
  const [selectedSubject, setSelectedSubject] = useState('');

  let subjects = [];

  if (institution == "UNILAG") {
    subjects = [
    'English Language',
    'Mathematics',
    'General Paper',
  ];
  } else if (institution == "UI" || institution == "OAU" ) {
    subjects = [
    'English Language',
    'Mathematics',
    'Chemistry',
    'Physics',
    'Biology',
    'Government',
    'Economics',
    'CRS',
  ];
  } else if (institution == "UNILORIN") {
    subjects = [
    'English Language',
    'Mathematics',
    'Current Affairs',
  ];
};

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
    if (modep === "Practice Mode") {
      if (selectedSubject === subject) {
        // If already selected, unselect it
        setSelectedSubject('');
      } else {
        setSelectedSubject(subject);
      }
    } else {
      const isSelected = selectedSubjects.includes(subject);
      if (isSelected) {
        setSelectedSubjects(prev => prev.filter(sub => sub !== subject));
      } else {
        setSelectedSubjects(prev => [...prev, subject]);
      }
    }
  };

 const nextScreen = () => {
  // SPECIAL CASE: UNILAG or UNILORIN in Full Exam Mode — skip checks
  if ((institution === "UNILAG" || institution === "UNILORIN") && modep === "Full Exam Mode") {
    navigation.navigate("ALLpreviewScreen", {
      mode: modep,
      time: timep,
      exam: 'Post-UTME',
      selectedSubjects: subjects, // or pass whatever is appropriate
    });
    return;
  }

  // Practice Mode: Single subject required
  if (modep === "Practice Mode") {
    if (selectedSubject) {
      navigation.navigate("ALLpreviewScreen", {
        mode: modep,
        time: timep,
        time2: 'mins',
        exam: 'Post-UTME',
        question: 40,
        level: "Exam Prep",
        selectedSubject: selectedSubject,
      });
      console.log("Practice mode - subject selected:", selectedSubject);
    } else {
      ToastAndroid.show("Please select a subject", ToastAndroid.SHORT);
    }
  } else {
    // Full Exam Mode for other institutions
    const hasEnglish = selectedSubjects.includes('English Language');
    const total = selectedSubjects.length;

    if (!hasEnglish) {
      ToastAndroid.show("English Language is compulsory", ToastAndroid.SHORT);
    } else if (total < 4) {
      ToastAndroid.show("You need to select 4 subjects", ToastAndroid.SHORT);
    } else if (total > 4) {
      ToastAndroid.show("ONLY 4 subjects allowed", ToastAndroid.SHORT);
    } else {
      navigation.navigate("ALLpreviewScreen", {
        mode: modep,
        time: timep,
        time2: 'mins',
        exam: exam,
        question: 40,
        selectedSubjects: selectedSubjects,
      });
    }
  }
};

  const isSubjectSelected = (subject) => {
    return modep === "Practice Mode"
      ? selectedSubject === subject
      : selectedSubjects.includes(subject);
  };

  return (
    <View style={{ width: '100%' }}>
      <View>

        { !((institution === "UNILAG" || institution === "UNILORIN") && modep === "Full Exam Mode") && (
          <>
          <Text style={styles.titleTXT}>
            {modep === "Practice Mode" ? 'Select one subject' : 'Select four subjects'}
          </Text>
          <Text style={styles.titleTXT2}>
            {modep === "Practice Mode"
              ? 'Select just one subject you would like to practice.'
              : 'English is compulsory. Select 3 more subjects.'}
          </Text>


          <View style={styles.selectContainer}>
          {subjects.map((subject, index) => (
            <BouncyCheckbox
              key={index}
              size={18}
              fillColor={Colors.orangespecial}
              unfillColor="#EDEDEE"
              text={subject}
              isChecked={isSubjectSelected(subject)}
              disableBuiltInState={modep !== "Practice Mode"}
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
          </>
        )}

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

export default POSTUTMEside2;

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
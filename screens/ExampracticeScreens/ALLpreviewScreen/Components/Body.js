import { StyleSheet, Text, View, Animated, Pressable } from 'react-native';
import React, { useRef, useState, useEffect } from 'react';
import Fonts from '../../../../themes/font';
import Colors from '../../../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Body = ({
  selectedSubjects = [], 
  mode,
  level,
  time,
  time2,
  navigation,
  question,
  exam,
}) => {

  const theTime = parseInt(time);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const formatSubjects = (subjects) => {
    // Ensure English is the first subject if it exists
    const sortedSubjects = subjects.includes("English Language") 
      ? ["English Language", ...subjects.filter(subj => subj !== "English Language")]
      : subjects;
  
    if (sortedSubjects.length === 0) return 'None';
    if (sortedSubjects.length === 1) return sortedSubjects[0];
    if (sortedSubjects.length === 2) return `${sortedSubjects[0]} and ${sortedSubjects[1]}`;
    return `${sortedSubjects.slice(0, -1).join(', ')}, and ${sortedSubjects[sortedSubjects.length - 1]}`;
  };

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const getTableNameFromSubject = (subject) => {
    return `utme_${subject.toLowerCase().replace(/\s+/g, '_')}_questions`;
  };

  const handleClick = () => {
    const subjectsArray = selectedSubjects;
  
    let reorderedSubjects;
  
    if (subjectsArray.length === 1) {
      reorderedSubjects = subjectsArray;
    } else {
      reorderedSubjects = [
        "English Language",
        ...subjectsArray.filter(subj => subj.toLowerCase() !== "english language"),
      ];
    }

    const tableNames = reorderedSubjects.map(getTableNameFromSubject);
  
    navigation.navigate("PreparingQuestionsScreen", {
      selectedSubjects: reorderedSubjects,
      mode: mode,
      time: time,
      tableNames: tableNames,
    });
  };  
  

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {level == "Higher Institution"? 
        <Text style={styles.title}>Selected Course</Text> :
        <Text style={styles.title}>{mode == "Practice Mode" ? 'Selected Subject' : 'Selected Subjects' }</Text>
      }
        <Text style={styles.subjectText}>{formatSubjects(selectedSubjects)}</Text>

        <View style={styles.divider} />

        <View style={[styles.modeRow, {marginBottom: 10 }]}>
          <Text style={styles.modeLabel}>Exam:</Text>
          <Text style={styles.modeValue}>{exam}</Text>
        </View>

        <View style={styles.modeRow}>
            <Text style={styles.modeLabel}>Mode:</Text>
            <Text style={styles.modeValue}>{mode}</Text>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Text style={styles.label}>Questions</Text>
            <Text style={styles.value}>{question}</Text>
          </View>
          <View style={styles.infoBox}>
          <Text style={styles.label}>Duration</Text>
          {(mode === "Practice Mode" && ( level === "Higher Institution" || exam === "WAEC" || exam === "NECO" || exam === "BECE" || exam === "NCEE" )) ? (
            <Text style={[styles.value, {fontSize: wp("3.5%"), width: 70, textAlign: 'center', marginTop: 8, fontFamily: Fonts.secondary}]}>No Time Limit</Text>
          ) : (
          <Text style={styles.value}>
            {theTime} <Text style={styles.unit}>{time2}</Text>
          </Text>
          )}
          </View>
        </View>

        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionsTitle}>Instructions</Text>
          {[
            'Answer all questions to the best of your ability within the allotted time.',
            'Review your answers before submitting to ensure accuracy.',
            'Avoid using external resources to ensure a fair assessment.',
          ].map((text, index) => (
            <View key={index} style={styles.instructionItem}>
              <Text style={styles.instructionNumber}>{index + 1}.</Text>
              <Text style={styles.instructionText}>{text}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Pressable onPress={handleClick} onPressIn={onPressIn} onPressOut={onPressOut} style={styles.nextBtn}>
            <Text style={styles.nextText}>START</Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
};

export default Body;

const styles = StyleSheet.create({
  container: {
    marginTop: hp('5%'),
    backgroundColor: '#ededee',
    flex: 1,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: wp('3%'),
    padding: wp('6%'),
  },
  title: {
    fontSize: wp('5%'),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
    fontWeight: '700',
    marginBottom: wp('2.5%'),
  },
  subjectText: {
    fontSize: wp('4.5%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    lineHeight: wp('6.5%'),
  },
  divider: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: wp('5%'),
  },
  modeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: wp('5%'),
  },
  modeLabel: {
    fontSize: wp('4%'),
    fontFamily: Fonts.primary,
    fontWeight: '600',
    color: '#555',
    marginRight: wp('2%'),
  },
  modeValue: {
    fontSize: wp('4.2%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: wp('6%'),
  },
  infoBox: {
    alignItems: 'center',
    flex: 1,
  },
  label: {
    fontSize: wp('3.8%'),
    fontFamily: Fonts.primary,
    color: '#888',
    marginBottom: wp('1.5%'),
  },
  value: {
    fontSize: wp('9%'),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
    fontWeight: '600',
  },
  unit: {
    fontSize: wp('4%'),
    color: '#666',
  },
  instructionsContainer: {
    backgroundColor: '#f9f9f9',
    borderRadius: wp('2%'),
    padding: wp('4%'),
    borderWidth: 1,
    borderColor: '#ddd',
  },
  instructionsTitle: {
    fontSize: wp('4.5%'),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
    fontWeight: '600',
    marginBottom: wp('3%'),
  },
  instructionItem: {
    flexDirection: 'row',
    marginBottom: wp('2.5%'),
  },
  instructionNumber: {
    fontSize: wp('4%'),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
    fontWeight: '500',
    marginRight: wp('2.5%'),
  },
  instructionText: {
    fontSize: wp('3.8%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    flex: 1,
    lineHeight: wp('5.5%'),
  },
  buttonContainer: {
    alignItems: 'flex-start',
    marginTop: wp('8%'),
  },
  nextBtn: {
    backgroundColor: Colors.orangespecial,
    justifyContent: 'center',
    alignItems: 'center',
    width: wp('38%'),
    paddingVertical: hp('1.7%'),
    borderRadius: wp('3%'),
  },
  nextText: {
    color: Colors.bgsecondary,
    fontSize: wp('4.5%'),
    fontFamily: Fonts.primary,
    fontWeight: '600',
  },
});

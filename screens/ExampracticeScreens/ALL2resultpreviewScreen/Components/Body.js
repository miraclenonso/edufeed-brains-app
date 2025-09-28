import { StyleSheet, Text, View, Animated, TouchableOpacity, Easing, ImageBackground, Pressable } from 'react-native'; 
import React, { useEffect, useRef, useState } from 'react';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import CircularProgress from 'react-native-circular-progress-indicator';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Color = Colors.orangespecial;

const Body = ({ 
  navigation,
  scores,
  attemptedSkipped,
  timeTaken,
  timeData,
  selectedSubjects,
  selectedOptions,
  questionsList,
  topicBreakdown,
}) => {

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const buttonScaleAnim = useRef(new Animated.Value(1)).current;
  const circleProgressAnim = useRef(new Animated.Value(0)).current;

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
    const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  const subjectTimeTaken = {};
  
  Object.entries(timeData).forEach(([subject, questions]) => {
    const totalTime = Object.values(questions).reduce((sum, val) => sum + val, 0);
    subjectTimeTaken[subject] = totalTime;
  });

  const groupedBySubject = topicBreakdown.reduce((acc, entry) => {
    if (!acc[entry.subject]) acc[entry.subject] = [];
    acc[entry.subject].push(entry);
    return acc;
  }, {});

  //ALL VALUES
  const totalScore = Object.values(scores).reduce((acc, curr) => acc + curr, 0);
  const correctAnswers = totalScore;
  const incorrectAnswers= 180 - correctAnswers;
  const totalAttempted = attemptedSkipped.reduce((sum, item) => sum + item.attempted, 0);
  const totalSkipped = attemptedSkipped.reduce((sum, item) => sum + item.skipped, 0);
  const formattedTimeTaken = formatTime(timeTaken);

  const accuracyPercentage = totalAttempted > 0
    ? Math.round((correctAnswers / 180) * 100)
    : 0;

  const [expandedSubject, setExpandedSubject] = useState(null);
  const [expandedAccuracy, setExpandedAccuracy] = useState(null);

  const toggleSubject = (subject) => {
    setExpandedSubject((prev) => (prev === subject ? null : subject));
  };

  const toggleAccuracy = (subject) => {
    setExpandedAccuracy((prev) => (prev === subject ? null : subject));
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(progressAnim, {
        toValue: accuracyPercentage,
        duration: 1200,
        useNativeDriver: false,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(circleProgressAnim, {
        toValue: accuracyPercentage,
        duration: 1500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),
    ]).start();
  }, [accuracyPercentage]);

  const handlePressIn = () => {
    Animated.spring(buttonScaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(buttonScaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const handleClick =()=> {
    navigation.navigate("ALL2solutionScreen", {
      questionsList: questionsList,
      selectedOptions: selectedOptions,
      timeData: timeData,
      selectedSubjects: selectedSubjects,
    });
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>

      <Animated.View style={[styles.metricsGrid, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>{totalScore} / 180</Text>
          <Text style={styles.metricLabel}>Score</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>{formattedTimeTaken}</Text>
          <Text style={styles.metricLabel}>Time Taken</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>{totalAttempted}</Text>
          <Text style={styles.metricLabel}>Attempted</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>{totalSkipped}</Text>
          <Text style={styles.metricLabel}>Skipped</Text>
        </View>
      </Animated.View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Accuracy Analysis</Text>
        <View style={styles.accuracyContainer}>
          <View style={styles.accuracyItem}>
            <Text style={styles.accuracyValue}>{totalScore}</Text>
            <Text style={styles.accuracyLabel}>Correct</Text>
          </View>
          <View style={styles.accuracyItem}>
            <Text style={styles.accuracyValue}>{incorrectAnswers}</Text>
            <Text style={styles.accuracyLabel}>Incorrect</Text>
          </View>
          <View style={styles.accuracyItem}>
            <CircularProgress
              value={accuracyPercentage}
              radius={25}
              progressValueColor={Color}
              activeStrokeColor={Color}
              inActiveStrokeColor={Colors.bgprimary}
              inActiveStrokeOpacity={0.5}
              inActiveStrokeWidth={18}
              activeStrokeWidth={8}
              duration={2000}
            />
            <Text style={styles.accuracyLabel}>Accuracy</Text>
          </View>
        </View>
      </View>

      {/* New Section: Collapsible Accuracy by Subject */}

      <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>Subject Accuracy Breakdown</Text>
      {selectedSubjects.map((subject, index) => {
        const correct = scores[subject] || 0;
        const subjectAttemptData = attemptedSkipped.find(item => item.subject === subject) || { attempted: 0, skipped: 0 };
        const attempted = subjectAttemptData.attempted;
        const skipped = subjectAttemptData.skipped;

        const timeInSeconds = (timeData[subject] 
          ? Object.values(timeData[subject]).reduce((sum, val) => sum + val, 0) 
          : 0
        );

        const isEnglish = subject === 'English Language';
        const totalQuestions = isEnglish ? 60 : 40;
        const incorrect = totalQuestions - correct;

        const accuracy = attempted > 0 ? Math.round((correct / incorrect) * 100) : 0;

        const formatTime = (totalSeconds) => {
          const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
          const seconds = (totalSeconds % 60).toString().padStart(2, '0');
          return `${minutes}:${seconds}`;
        };

        return (
          <View key={index}>
            <TouchableOpacity onPress={() => toggleAccuracy(subject)} style={styles.topicCard}>
              <Text style={styles.topicText}>{subject}</Text>
              <Text style={styles.topicPercent}>{expandedAccuracy === subject ? "-" : "+"}</Text>
            </TouchableOpacity>
            {expandedAccuracy === subject && (
              <View style={[styles.topicCard, { backgroundColor: "#f5f5f5", marginLeft: wp("3%") }]}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.topicText}>Score: {correct}/{totalQuestions}</Text>
                  <Text style={styles.topicText}>Time Taken: {formatTime(timeInSeconds)}</Text>
                  <Text style={styles.topicText}>Attempted: {attempted}</Text>
                  <Text style={styles.topicText}>Skipped: {skipped}</Text>
                  <Text style={styles.topicText}>Correct: {correct}</Text>
                  <Text style={styles.topicText}>Incorrect: {incorrect}</Text>
                  <Text style={styles.topicText}>Accuracy: {accuracy}%</Text>
                </View>
              </View>
            )}
          </View>
        );
      })}
      </View>

      <View style={styles.topicContainer}>
  <Text style={styles.sectionTitle}>Topic Breakdown</Text>

  {Object.entries(groupedBySubject).map(([subject, topics], index) => (
    <View key={index}>
      <TouchableOpacity onPress={() => toggleSubject(subject)} style={styles.topicCard}>
        <Text style={styles.topicText}>{subject}</Text>
        <Text style={styles.topicPercent}>{expandedSubject === subject ? "-" : "+"}</Text>
      </TouchableOpacity>

      {expandedSubject === subject && topics.map((topic, i) => (
        <View
          key={i}
          style={[styles.topicCard, { backgroundColor: "#f5f5f5", marginLeft: wp("3%") }]}
        >
          <Text style={styles.topicText}>{topic.topic}</Text>
          <Text style={styles.topicPercent}>
            {`${topic.correct}/${topic.total} (${topic.percentage}%)`}
          </Text>
        </View>
      ))}
    </View>
  ))}
</View>


      <View style={styles.buttonContainer}>
        <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={handleClick}>
          <Animated.View style={[styles.button1, { transform: [{ scale: buttonScaleAnim }] }]}>
            <ImageBackground
              style={styles.buttonBackground}
              source={require("../../../../assets/images/OtherIcons/view_solutions.jpg")}
              resizeMode="cover"
            />
          </Animated.View>
        </Pressable>
      </View>
    </Animated.View>
  );
};

export default Body;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ededee',
    paddingHorizontal: wp('1%'),
    paddingTop: wp('5%'),
    paddingBottom: wp('5%'),
  },
  header: {
    fontFamily: Fonts.primary,
    fontSize: wp('4%'),
    color: Colors.orangespecial,
    marginBottom: hp('3%'),
    textAlign: 'center',
    letterSpacing: 0.6,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: hp('3%'),
  },
  metricCard: {
    width: wp('41.5%'), 
    borderRadius: 12,
    padding: wp('3%'),
    marginBottom: hp('1.5%'),
    alignItems: 'center',
    borderLeftWidth: 3,
    borderLeftColor: Color, //here
    backgroundColor: Colors.bgsecondary,
  },
  metricValue: {
    fontFamily: Fonts.primary,
    fontSize: wp('4.5%'),
    color: Colors.fontprimary,
  },
  metricLabel: {
    fontFamily: Fonts.secondary,
    fontSize: wp('3%'),
    color: Colors.fontsecondary,
    marginTop: hp('0.3%'),
  },
  sectionCard: {
    borderRadius: 12,
    padding: wp('4%'),
    marginBottom: hp('2%'),
    borderLeftWidth: 3,
    borderLeftColor: Color,
    borderRightWidth: 3,
    borderRightColor: Color,
    backgroundColor: Colors.bgsecondary,
  },
  sectionTitle: {
    fontFamily: Fonts.primary,
    fontSize: wp('4%'),
    color: Colors.fontprimary,
    marginBottom: hp('1.5%'),
    letterSpacing: 0.3,
  },
  accuracyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp('1.5%'),
  },
  accuracyItem: {
    alignItems: 'center',
    flex: 1,
  },
  accuracyValue: {
    fontFamily: Fonts.primary,
    fontSize: wp('4.5%'),
    color: Color,
  },
  accuracyLabel: {
    fontFamily: Fonts.secondary,
    fontSize: wp('3%'),
    color: Colors.fontsecondary,
    marginTop: hp('0.3%'),
  },
  topicContainer: {
    borderRadius: 12,
    padding: wp('3%'),
    backgroundColor: Colors.bgsecondary,
    borderLeftWidth: 3,
    borderLeftColor: Color,
    borderRightWidth: 3,
    borderRightColor: Color,
  },
  topicCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: wp('2.5%'),
    marginBottom: hp('1.5%'),
  },
  topicText: {
    fontFamily: Fonts.secondary,
    fontSize: wp('3.5%'),
    color: Colors.fontsecondary,
    flex: 1,
  },
  topicProgressContainer: {
    width: wp('20%'),
    height: hp('0.6%'),
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
    marginHorizontal: wp('2%'),
  },
  topicPercent: {
    fontFamily: Fonts.secondary,
    fontSize: wp('3.5%'),
    color: Colors.fontsecondary,
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: hp('2%'),
  },
  button: {
    backgroundColor: Colors.fontprimary,
    borderRadius: 8,
    paddingVertical: hp('1.9%'),
    marginTop: wp("5%"),
    width: wp("86%"),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    fontFamily: Fonts.primary,
    fontSize: wp('4%'),
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: hp('5%'),
    alignItems: 'center',
  },
  button1: {
    width: wp('85%'),
    height: hp('7.5%'),
    borderRadius: 15,
    overflow: 'hidden',
  },
  buttonBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
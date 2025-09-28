import { StyleSheet, Text, View, Animated, TouchableOpacity, Easing, ImageBackground, Pressable } from 'react-native';
import React, { useEffect, useRef } from 'react';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import CircularProgress from 'react-native-circular-progress-indicator';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

 const Color = Colors.orangespecial;
 
const Body = ({
  navigation, 
  score, 
  timeTaken, 
  attempted, 
  skipped, 
  questionsList, 
  selectedOptions, 
  topicBreakdown, 
  timeData 
}) => {

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const buttonScaleAnim = useRef(new Animated.Value(1)).current;
  const circleProgressAnim = useRef(new Animated.Value(0)).current;

  // ✅ Replace these values when needed
  const totalQuestions = questionsList.length;
  const correctAnswers = score;
  const incorrect = totalQuestions-score;

  const accuracyPercentage =
    score > 0
      ? Math.round((score / 40) * 100)
      : 0;

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60).toString().padStart(2, '0');
    const sec = (seconds % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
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
  }, [fadeAnim, progressAnim, scaleAnim, circleProgressAnim, accuracyPercentage]);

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

  const circleStrokeDashoffset = circleProgressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: [283, 0], // 283 is the circumference for radius 45
  });

  const handleClick =()=> {
    navigation.navigate("TopicDrillsolutionScreen", {
      questionsList: questionsList,
      selectedOptions: selectedOptions,
      timeData: timeData,
    });
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      

      <Animated.View style={[styles.metricsGrid, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>{correctAnswers} / {totalQuestions}</Text>
          <Text style={styles.metricLabel}>Score</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>{formatTime(timeTaken)}</Text>
          <Text style={styles.metricLabel}>Time Taken</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>{attempted}</Text>
          <Text style={styles.metricLabel}>Attempted</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>{skipped}</Text>
          <Text style={styles.metricLabel}>Skipped</Text>
        </View>
      </Animated.View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Accuracy Analysis</Text>
        <View style={styles.accuracyContainer}>
          <View style={styles.accuracyItem}>
            <Text style={styles.accuracyValue}>{correctAnswers}</Text>
            <Text style={styles.accuracyLabel}>Correct</Text>
          </View>
          <View style={styles.accuracyItem}>
            <Text style={styles.accuracyValue}>{incorrect}</Text>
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

      {/* <Text style={styles.sectionTitle}>Topic Breakdown</Text>
      <View style={styles.topicContainer}>
      {topicBreakdown.map((topicItem, i) => (
        <View key={i} style={styles.topicCard}>
          <Text style={styles.topicText}>{topicItem.topic}</Text>
          <Text style={styles.topicPercent}>
            {topicItem.correct}/{topicItem.total} ({topicItem.percentage}%)
          </Text>
        </View>
      ))}
      </View>*/}

      <View style={styles.buttonContainer}>
        <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={handleClick} >
          <Animated.View style={[styles.button1, { transform: [{ scale: buttonScaleAnim }] }]}>
            <ImageBackground style={styles.buttonBackground} source={require("../../../../assets/images/OtherIcons/view_solutions.jpg")} resizeMode="cover" />
          </Animated.View>
        </Pressable>
      </View>

    </Animated.View>
  );
};

export default Body;

// Keep your styles the same or update if needed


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
    backgroundColor: Colors.bgsecondary, //#f8f9fb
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
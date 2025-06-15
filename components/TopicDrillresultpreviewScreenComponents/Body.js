import { StyleSheet, Text, View, ImageBackground, Pressable } from 'react-native';
import React from 'react';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import CircularProgress from 'react-native-circular-progress-indicator';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Color = Colors.orangespecial;

const Body = ({ navigation }) => {
  const correctAnswers = 50;
  const totalQuestions = 50;

  const accuracyPercentage = correctAnswers > 0
    ? Math.round((correctAnswers / totalQuestions) * 100)
    : 0;

  const handleClick = () => {
    navigation.navigate("ALLsolutionScreen");
  };

  return (
    <View style={styles.container}>
      <View style={styles.metricsGrid}>
        <View style={styles.metricCardFull}>
          <Text style={styles.metricValue}>{correctAnswers} / {totalQuestions}</Text>
          <Text style={styles.metricLabel}>Score</Text>
        </View>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Accuracy Analysis</Text>
        <View style={styles.accuracyContainer}>
          <View style={styles.accuracyItem}>
            <Text style={styles.accuracyValue}>{correctAnswers}</Text>
            <Text style={styles.accuracyLabel}>Correct</Text>
          </View>
          <View style={styles.accuracyItem}>
            <Text style={styles.accuracyValue}>{totalQuestions - correctAnswers}</Text>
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
              duration={1200}
            />
            <Text style={styles.accuracyLabel}>Accuracy</Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Pressable onPress={handleClick}>
          <View style={styles.button1}>
            <ImageBackground
              style={styles.buttonBackground}
              source={require("../../images/view_solutions.jpg")}
              resizeMode="cover"
            />
          </View>
        </Pressable>
      </View>
    </View>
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
  metricsGrid: {
    alignItems: 'center',
    marginBottom: hp('3%'),
  },
  metricCardFull: {
    width: wp('85%'),
    borderRadius: 12,
    padding: wp('4%'),
    alignItems: 'center',
    borderLeftWidth: 3,
    borderLeftColor: Color,
    backgroundColor: Colors.bgsecondary,
  },
  metricValue: {
    fontFamily: Fonts.primary,
    fontSize: wp('6%'),
    color: Colors.fontprimary,
  },
  metricLabel: {
    fontFamily: Fonts.secondary,
    fontSize: wp('3.5%'),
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
    fontSize: wp('4.5%'),
    color: Colors.fontprimary,
    marginBottom: hp('1.5%'),
    letterSpacing: 0.3,
    textAlign: 'center',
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
    fontSize: wp('5%'),
    color: Color,
  },
  accuracyLabel: {
    fontFamily: Fonts.secondary,
    fontSize: wp('3%'),
    color: Colors.fontsecondary,
    marginTop: hp('0.3%'),
  },
  buttonContainer: {
    marginTop: hp('5%'),
    alignItems: 'center',
  },
  button1: {
    width: wp("85%"),
    height: hp("7%"),
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonBackground: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

import { StatusBar, View, StyleSheet, ScrollView } from 'react-native';
import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import Header from '../../components/UTMEpracticeScreenComponents/Header';
import Header2 from '../../components/UTMEpracticeScreenComponents/Header2';
import Calculator from '../../components/UTMEpracticeScreenComponents/Calculator';
import QuestionAnswer from '../../components/UTMEpracticeScreenComponents/QuestionAnswer';
import PreviousNext from '../../components/UTMEpracticeScreenComponents/PreviousNext';

const questions = Array.from({ length: 40 }, (_, index) => ({
  question: `Sample Question ${index + 1}: What is the correct answer?`,
  options: [
    { key: 'A', text: 'Option A' },
    { key: 'B', text: 'Option B' },
    { key: 'C', text: 'Option C' },
    { key: 'D', text: 'Option D' },
  ],
}));

const UTMEpracticeScreen = ({ navigation }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor(Colors.bgprimary, false);
        } catch (error) {
          console.log('Failed to set navigation bar color:', error);
        }
      };

      setNavBarColor();
    }, [])
  );

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"} />
      <View style={{ flex: 1 }}>
        <Header navigation={navigation} duration={1800} onTimeUp={() => console.log("Time's up!")} />
        <Header2
          totalQuestions={questions.length}
          selected={currentQuestionIndex + 1}
          onQuestionSelect={(index) => setCurrentQuestionIndex(index - 1)}
          open={() => global.openCalculator?.()}
        />
        <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
          <QuestionAnswer
            question={questions[currentQuestionIndex]}
            index={currentQuestionIndex}
            total={questions.length}
          />
        </ScrollView>
      </View>
      <PreviousNext onNext={handleNext} onPrevious={handlePrevious} />
      <Calculator />
    </View>
  );
};

export default UTMEpracticeScreen;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
    paddingTop: wp("1.5%"),
    paddingHorizontal: wp("6%"),
  },
});

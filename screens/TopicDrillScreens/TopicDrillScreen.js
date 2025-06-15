import { StatusBar, View, StyleSheet, ScrollView, BackHandler, Alert } from 'react-native';
import React, { useCallback, useState, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import Header from '../../components/TopicDrillScreenComponents/Header';
import Header2 from '../../components/TopicDrillScreenComponents/Header2';
import Calculator from '../../components/TopicDrillScreenComponents/Calculator';
import QuestionAnswer from '../../components/TopicDrillScreenComponents/QuestionAnswer';
import PreviousNext from '../../components/TopicDrillScreenComponents/PreviousNext';
import AreYouSure from '../../components/TopicDrillScreenComponents/AreYouSure';

const questions = Array.from({ length: 40 }, (_, index) => ({
  question: `Sample Question ${index + 1}: What is the correct answer?`,
  options: [
    { key: 'A', text: 'Option A' },
    { key: 'B', text: 'Option B' },
    { key: 'C', text: 'Option C' },
    { key: 'D', text: 'Option D' },
  ],
}));

const TopicDrillScreen = ({ navigation }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [clicked, setClicked] = useState("");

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


  useEffect(() => {
    const backAction = () => {
      global.openConfirmation?.()
      setClicked("Back");
      // Return true to prevent default behavior (i.e., prevent going back)
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove(); // Cleanup on unmount
  }, []);

  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"} />
      <View style={{ flex: 1 }}>
        <Header navigation={navigation} clicked={clicked} setClicked={setClicked} duration={1800} onTimeUp={() => console.log("Time's up!")} />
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
      <AreYouSure navigation={navigation} clicked={clicked} setClicked={setClicked} />
      <Calculator />
    </View>
  );
};

export default TopicDrillScreen;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
    paddingTop: wp("1.5%"),
    paddingHorizontal: wp("6%"),
  },
});
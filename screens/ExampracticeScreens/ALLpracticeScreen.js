import { StatusBar, View, StyleSheet, ScrollView, BackHandler } from 'react-native';
import React, { useCallback, useState, useEffect, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import Header from '../../components/ALLpracticeScreenComponents/Header';
import Header2 from '../../components/ALLpracticeScreenComponents/Header2';
import Calculator from '../../components/ALLpracticeScreenComponents/Calculator';
import QuestionAnswer from '../../components/ALLpracticeScreenComponents/QuestionAnswer';
import PreviousNext from '../../components/ALLpracticeScreenComponents/PreviousNext';
import AreYouSure from '../../components/ALLpracticeScreenComponents/AreYouSure';
import Passage from '../../components/ALLpracticeScreenComponents/Passage';
import { SafeAreaView } from 'react-native-safe-area-context';

const ALLpracticeScreen = ({ navigation, route }) => {
  const { selectedSubjects, mode, time, questionsList } = route.params;

  const [score, setScore] = useState(0);
  const [timeTaken, setTimeTaken] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [questionTimers, setQuestionTimers] = useState({});
  const [passage, setPassage] = useState("");

  const parseMinutesToSeconds = (timeStr) => {
    if (!timeStr) return 1800; // default to 30 minutes
    const num = parseInt(timeStr.replace('min', '').trim());
    return num * 60;
  };

  const duration = parseMinutesToSeconds(time);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [clicked, setClicked] = useState("");
  const [isModalVisible, setModalVisible] = useState(false);

  // 🔁 Ref for vertical scroll
  const verticalScrollRef = useRef(null);

  // 🔁 Scroll to top whenever question index changes
  useEffect(() => {
    verticalScrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [currentQuestionIndex]);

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
    if (currentQuestionIndex < questionsList.length - 1) {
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
      global.openConfirmation?.();
      setClicked("Back");
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, []);

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"} />
      <View style={{ flex: 1 }}>
        <Header
          mode={mode}
          time={time}
          clicked={clicked}
          setClicked={setClicked}
          duration={duration}
          setTimeTaken={setTimeTaken}
        />
        <Header2
          totalQuestions={questionsList.length}
          selected={currentQuestionIndex + 1}
          onQuestionSelect={(index) => setCurrentQuestionIndex(index - 1)}
          open={() => global.openCalculator?.()}
        />
        <ScrollView
          ref={verticalScrollRef}
          contentContainerStyle={{ paddingBottom: 10 }}
          showsVerticalScrollIndicator={false}
        >
          <QuestionAnswer
            questionsList={questionsList}
            index={currentQuestionIndex}
            score={score}
            selectedOptions={selectedOptions}
            setSelectedOptions={setSelectedOptions}
            setScore={setScore}
            questionTimers={questionTimers}
            setModalVisible={setModalVisible}
            setQuestionTimers={setQuestionTimers}
            setPassage={setPassage}
          />
        </ScrollView>
      </View>
      <PreviousNext 
        onNext={handleNext}
        onPrevious={handlePrevious}
        currentIndex={currentQuestionIndex + 1}
        totalQuestions={questionsList.length}
      />
      <AreYouSure
        navigation={navigation} 
        clicked={clicked} 
        score={score}
        setScore={setScore}
        setClicked={setClicked}
        timeTaken={timeTaken}
        duration={duration}
        selectedOptions={selectedOptions}
        questionsList={questionsList}
        questionTimers={questionTimers}
        selectedSubjects={selectedSubjects}
      />
      <Calculator />
      <Passage
        isModalVisible={isModalVisible}
        setModalVisible={setModalVisible}
        passage={passage}
      />
    </SafeAreaView>
  );
};

export default ALLpracticeScreen;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
    paddingTop: wp("1.5%"),
    paddingHorizontal: wp("6%"),
  },
});

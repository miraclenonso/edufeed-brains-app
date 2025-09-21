import { StatusBar, View, StyleSheet, ScrollView, BackHandler } from 'react-native';
import React, { useCallback, useState, useRef, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import Header from '../../components/TopicDrillsolutionScreenComponents/Header';
import Header2 from '../../components/TopicDrillsolutionScreenComponents/Header2';
import PreviousNext from '../../components/TopicDrillsolutionScreenComponents/PreviousNext';
import QuestionAnswer from '../../components/TopicDrillsolutionScreenComponents/QuestionAnswer';
import Explanation from '../../components/TopicDrillsolutionScreenComponents/Explanation';
import Passage from '../../components/TopicDrillsolutionScreenComponents/Passage';
import { SafeAreaView } from 'react-native-safe-area-context';

const TopicDrillsolutionScreen = ({ navigation, route }) => {
  const { questionsList, selectedOptions, timeData } = route.params;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [passage, setPassage] = useState("");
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

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        navigation.goBack();
        return true;
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [navigation])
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

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"} />
      <View style={{ flex: 1 }}>
        <Header navigation={navigation} />
        <Header2
          totalQuestions={questionsList.length}
          selected={currentQuestionIndex + 1}
          onQuestionSelect={(index) => setCurrentQuestionIndex(index - 1)}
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
            setPassage={setPassage}
            setModalVisible={setModalVisible}
            selectedOptions={selectedOptions}
            setSelectedOptions={() => {}}
            setScore={() => {}}
            timeData={timeData}
          />
        </ScrollView>
      </View>
      <PreviousNext
        onNext={handleNext}
        onPrevious={handlePrevious}
        currentIndex={currentQuestionIndex + 1}
        totalQuestions={questionsList.length}
      />
      <Explanation
        questionsList={questionsList}
        index={currentQuestionIndex}
      />
      <Passage
        isModalVisible={isModalVisible}
        setModalVisible={setModalVisible}
        passage={passage}
      />
    </SafeAreaView>
  );
};

export default TopicDrillsolutionScreen;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
    paddingTop: wp("1.5%"),
    paddingHorizontal: wp("6%"),
  },
});

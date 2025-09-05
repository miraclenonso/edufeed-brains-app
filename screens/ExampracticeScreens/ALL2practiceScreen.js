import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Animated, TouchableOpacity,
  Dimensions, StatusBar, BackHandler
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '../../themes/colors';
import Header from '../../components/ALL2practiceScreenComponents/Header';
import Header2 from '../../components/ALL2practiceScreenComponents/Header2';
import Calculator from '../../components/ALL2practiceScreenComponents/Calculator';
import QuestionAnswer from '../../components/ALL2practiceScreenComponents/QuestionAnswer';
import PreviousNext from '../../components/ALL2practiceScreenComponents/PreviousNext';
import AreYouSure from '../../components/ALL2practiceScreenComponents/AreYouSure';
import Passage from '../../components/ALL2practiceScreenComponents/Passage';

const { width } = Dimensions.get('window');

const ALL2practiceScreen = ({ navigation, route }) => {
  const { selectedSubjects = [], questionsList = [], mode, time } = route.params || {};

  const [passage, setPassage] = useState("");
  const [isModalVisible, setModalVisible] = useState(false);

  // ✅ Build questionsPerSubject based only on selectedSubjects
  const questionsPerSubject = selectedSubjects.reduce((acc, subject) => {
    const subjectItem = questionsList.find(item => item.subject === subject);
    acc[subject] = subjectItem?.questions || [];
    return acc;
  }, {});

  const subjectKeys = selectedSubjects;

  const [clicked, setClicked] = useState('');
  const [questionIndices, setQuestionIndices] = useState(
    Object.fromEntries(subjectKeys.map(subject => [subject, 0]))
  );

  useEffect(() => {
    const subjectKey = subjectKeys[activeTab];
    verticalScrollRefs.current[subjectKey]?.scrollTo({ y: 0, animated: false });
  }, [questionIndices]);

  const [selectedOptions, setSelectedOptions] = useState(
    Object.fromEntries(subjectKeys.map(subject => [subject, {}]))
  );

  const [scores, setScores] = useState(
    Object.fromEntries(subjectKeys.map(subject => [subject, 0]))
  );

  const [questionTimers, setQuestionTimers] = useState(
    Object.fromEntries(subjectKeys.map(subject => [subject, {}]))
  );

  const [timeTaken, setTimeTaken] = useState(0);
  const duration = 7200;

  const scrollRef = useRef(null);
  const verticalScrollRefs = useRef({});
  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeTab, setActiveTab] = useState(0);

  const handleScrollEnd = (e) => {
    const newIndex = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveTab(newIndex);
  };

  const scrollToTab = (index) => {
    scrollRef.current?.scrollTo({ x: width * index, animated: true });
    setActiveTab(index);
  };

  const handleNext = () => {
    const subjectKey = subjectKeys[activeTab];
    const currentIndex = questionIndices[subjectKey];
    if (currentIndex < (questionsPerSubject[subjectKey]?.length || 0) - 1) {
      setQuestionIndices(prev => ({
        ...prev,
        [subjectKey]: currentIndex + 1,
      }));
    }
  };

  const handlePrevious = () => {
    const subjectKey = subjectKeys[activeTab];
    const currentIndex = questionIndices[subjectKey];
    if (currentIndex > 0) {
      setQuestionIndices(prev => ({
        ...prev,
        [subjectKey]: currentIndex - 1,
      }));
    }
  };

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

  useEffect(() => {
    const backAction = () => {
      global.openConfirmation?.();
      setClicked('Back');
      return true;
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, []);

  const indicatorTranslateX =
    subjectKeys.length >= 2
      ? scrollX.interpolate({
          inputRange: subjectKeys.map((_, i) => i * width),
          outputRange: subjectKeys.map((_, i) => i * 100),
        })
      : new Animated.Value(0);
  
  const currentSubject = subjectKeys[activeTab];
  const currentQuestionIndex = questionIndices[currentSubject] || 0;

  const isFirstSubject = activeTab === 0;
  const isLastSubject = activeTab === subjectKeys.length - 1;

  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === (questionsPerSubject[currentSubject]?.length || 0) - 1;

  const hideBackButton = isFirstSubject && isFirstQuestion;
  const hideNextButton = isLastSubject && isLastQuestion;

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle="dark-content" />

      <Header
        clicked={clicked}
        setClicked={setClicked}
        duration={duration}
        setTimeTaken={setTimeTaken}
        timeTaken={timeTaken}
      />

      <View style={styles.tabWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabContainer}
        >
          {subjectKeys.map((subject, i) => (
            <TouchableOpacity key={subject} style={styles.tab} onPress={() => scrollToTab(i)}>
              <Text style={[styles.tabText, activeTab === i && styles.activeTabText]}>
                {subject.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
          {subjectKeys.length >= 2 && (
            <Animated.View
              style={[
                styles.indicator,
                {
                  transform: [{ translateX: indicatorTranslateX }],
                },
              ]}
            />
          )}
        </ScrollView>
      </View>

      {subjectKeys.length > 0 && (
        <Header2
          totalQuestions={questionsPerSubject[subjectKeys[activeTab]]?.length || 0}
          selected={(questionIndices[subjectKeys[activeTab]] || 0) + 1}
          subject={subjectKeys[activeTab]}
          onQuestionSelect={(newIndex) =>
            setQuestionIndices(prev => ({
              ...prev,
              [subjectKeys[activeTab]]: newIndex - 1,
            }))
          }
          open={() => global.openCalculator?.()}
        />
      )}

      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onMomentumScrollEnd={handleScrollEnd}
        scrollEventThrottle={16}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {subjectKeys.map((subjectKey) => (
          <View key={subjectKey} style={{ width }}>
            <ScrollView
              ref={(ref) => {
                if (ref) verticalScrollRefs.current[subjectKey] = ref;
              }}
              contentContainerStyle={styles.questionContainer}
              showsVerticalScrollIndicator={false}
            >
              <QuestionAnswer
                subject={subjectKey}
                question={questionsPerSubject[subjectKey]?.[questionIndices[subjectKey]]}
                index={questionIndices[subjectKey]}
                total={questionsPerSubject[subjectKey]?.length || 0}
                selectedOptions={selectedOptions}
                setSelectedOptions={setSelectedOptions}
                setScore={setScores}
                questionTimers={questionTimers}
                setQuestionTimers={setQuestionTimers}
                setModalVisible={setModalVisible}
                setPassage={setPassage}
                activeSubject={subjectKeys[activeTab]}
                activeIndex={questionIndices[subjectKeys[activeTab]]}
              />
            </ScrollView>
          </View>
        ))}
      </Animated.ScrollView>

      <PreviousNext 
        onNext={handleNext} 
        onPrevious={handlePrevious}
        hideBackButton={hideBackButton} 
        hideNextButton={hideNextButton}
      />

      <AreYouSure
        navigation={navigation}
        clicked={clicked}
        setClicked={setClicked}
        scores={scores}
        selectedOptions={selectedOptions}
        questionsList={questionsPerSubject}
        timeTaken={timeTaken}
        duration={duration}
        selectedSubjects={subjectKeys}
        questionTimers={questionTimers}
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

export default ALL2practiceScreen;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
    paddingTop: wp('1.5%'),
  },
  tabWrapper: {
    marginHorizontal: wp("5%"),
    marginTop: wp("2%"),
    marginBottom: 8,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  tabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 14,
    color: Colors.fontsecondary,
    fontWeight: '600',
  },
  activeTabText: {
    color: Colors.fontprimary,
  },
  indicator: {
    position: 'absolute',
    height: 3,
    backgroundColor: Colors.primary,
    bottom: 0,
    width: 100,
  },
  questionContainer: {
    paddingBottom: 10,
  },
});

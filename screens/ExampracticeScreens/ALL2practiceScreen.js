import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Animated, TouchableOpacity,
  Dimensions, StatusBar, BackHandler
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

import Colors from '../../themes/colors';
import Header from '../../components/ALL2practiceScreenComponents/Header';
import Header2 from '../../components/ALL2practiceScreenComponents/Header2';
import Calculator from '../../components/ALL2practiceScreenComponents/Calculator';
import QuestionAnswer from '../../components/ALL2practiceScreenComponents/QuestionAnswer';
import PreviousNext from '../../components/ALL2practiceScreenComponents/PreviousNext';
import AreYouSure from '../../components/ALL2practiceScreenComponents/AreYouSure';

const { width } = Dimensions.get('window');

const subjects = {
  math: Array.from({ length: 40 }, (_, i) => ({
    question: `Math Question ${i + 1}: What is the correct answer?`,
    options: ['A', 'B', 'C', 'D'].map(key => ({ key, text: `Option ${key}` })),
  })),
  english: Array.from({ length: 40 }, (_, i) => ({
    question: `English Question ${i + 1}: What is the correct answer?`,
    options: ['A', 'B', 'C', 'D'].map(key => ({ key, text: `Option ${key}` })),
  })),
  physics: Array.from({ length: 40 }, (_, i) => ({
    question: `Physics Question ${i + 1}: What is the correct answer?`,
    options: ['A', 'B', 'C', 'D'].map(key => ({ key, text: `Option ${key}` })),
  })),
  chemistry: Array.from({ length: 40 }, (_, i) => ({
    question: `Chemistry Question ${i + 1}: What is the correct answer?`,
    options: ['A', 'B', 'C', 'D'].map(key => ({ key, text: `Option ${key}` })),
  })),
};

const subjectKeys = Object.keys(subjects);

const ALL2practiceScreen = ({ navigation }) => {
  const [clicked, setClicked] = useState('');
  const [questionIndices, setQuestionIndices] = useState({
    math: 0,
    english: 0,
    physics: 0,
    chemistry: 0,
  });
  const scrollRef = useRef(null);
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
    if (currentIndex < subjects[subjectKey].length - 1) {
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

  const indicatorTranslateX = scrollX.interpolate({
    inputRange: subjectKeys.map((_, i) => i * width),
    outputRange: subjectKeys.map((_, i) => (width / subjectKeys.length) * i),
  });

  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle="dark-content" />

      <Header
        clicked={clicked}
        setClicked={setClicked}
        duration={1800}
        onTimeUp={() => console.log("Time's up!")}
      />

      <View style={styles.tabContainer}>
        {subjectKeys.map((subject, i) => (
          <TouchableOpacity key={subject} style={styles.tab} onPress={() => scrollToTab(i)}>
            <Text style={[styles.tabText, activeTab === i && styles.activeTabText]}>
              {subject.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
        <Animated.View
          style={[
            styles.indicator,
            {
              transform: [{ translateX: indicatorTranslateX }],
              width: width / subjectKeys.length,
            },
          ]}
        />
      </View>

      <Header2
        totalQuestions={subjects[subjectKeys[activeTab]].length}
        selected={questionIndices[subjectKeys[activeTab]] + 1}
        onQuestionSelect={(newIndex) =>
          setQuestionIndices(prev => ({
            ...prev,
            [subjectKeys[activeTab]]: newIndex - 1,
          }))
        }
        open={() => global.openCalculator?.()}
      />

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
              contentContainerStyle={styles.questionContainer}
              showsVerticalScrollIndicator={false}
            >
              <QuestionAnswer
                question={subjects[subjectKey][questionIndices[subjectKey]]}
                index={questionIndices[subjectKey]}
                total={subjects[subjectKey].length}
              />
            </ScrollView>
          </View>
        ))}
      </Animated.ScrollView>

      <PreviousNext onNext={handleNext} onPrevious={handlePrevious} />
      <AreYouSure navigation={navigation} clicked={clicked} setClicked={setClicked} />
      <Calculator />
    </View>
  );
};

export default ALL2practiceScreen;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
    paddingTop: wp('1.5%'),
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    position: 'relative',
    borderBottomWidth: 1,
    borderColor: '#ccc',
    marginBottom: 8,
    marginHorizontal: wp("5%"),
    marginTop: wp("2%"),
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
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
  },
  questionContainer: {
    paddingBottom: 100,
  },
});

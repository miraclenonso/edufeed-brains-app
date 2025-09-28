import { StyleSheet, Text, View, Image, Pressable, ScrollView } from 'react-native';
import React, { useRef, useEffect } from 'react';
import Fonts from '../../../../themes/font';
import Colors from '../../../../themes/colors';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const Header2 = ({ totalQuestions = 40, onQuestionSelect, selected = 1, open, subject = '' }) => {
  const scrollRef = useRef(null);

  const getQuestionCount = () => {
    if (subject?.toLowerCase() === 'english') {
      return 60;
    }
    return totalQuestions > 0 ? totalQuestions : 40; // fallback
  };

  const questionCount = getQuestionCount();

  // Ensure selected is within bounds
  const safeSelected = Math.min(Math.max(1, selected), questionCount);
  if (safeSelected !== selected) {
    // This will trigger a re-render with the corrected value
    onQuestionSelect?.(safeSelected);
    return null; // Skip rendering until corrected value comes back
  }

  const handleSelect = (num) => {
    onQuestionSelect?.(num);
  };

  useEffect(() => {
    if (scrollRef.current && safeSelected > 0) {
      const itemWidth = wp("9%") + wp("3.2%");
      scrollRef.current.scrollTo({
        x: (safeSelected - 1) * itemWidth,
        animated: true,
      });
    }
  }, [safeSelected, questionCount]); // Add questionCount to dependencies

  const renderQuestionIndicators = () => {
    const circles = [];
    for (let i = 1; i <= questionCount; i++) {
      const isActive = safeSelected === i;
      circles.push(
        <Pressable
          key={i}
          onPress={() => handleSelect(i)}
          style={[
            styles.circle,
            { backgroundColor: isActive ? Colors.orangespecial : '#E0E0E0' },
          ]}
        >
          <Text style={[styles.circleText, { color: isActive ? '#fff' : '#000' }]}>{i}</Text>
        </Pressable>
      );
    }
    return circles;
  };

  return (
    <View style={styles.main}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.subMainOne}
        ref={scrollRef}
        contentContainerStyle={{ paddingRight: wp("3.2%") }}
      >
        {renderQuestionIndicators()}
      </ScrollView>
      <Pressable onPress={open} style={styles.subMainTwo}>
        <Image style={styles.iconUI} source={require("../../../../assets/images/PracticeIcons/calculator.png")} />
      </Pressable>
    </View>
  );
};

export default Header2;

const styles = StyleSheet.create({
  main: {
    marginTop: wp("5%"),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp("5%"),
  },
  subMainOne: {
    flexDirection: 'row',
    flex: 1,
  },
  subMainTwo: {
    marginLeft: wp("3%"),
  },
  iconUI: {
    width: wp("7%"),
    height: wp("7%"),
    tintColor: Colors.fontprimary,
    resizeMode: 'cover',
  },
  circle: {
    width: wp("9%"),
    height: wp("9%"),
    borderRadius: wp("8%"),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp("3.2%"),
  },
  circleText: {
    fontSize: wp("4.5%"),
    fontFamily: Fonts.secondary,
  },
});

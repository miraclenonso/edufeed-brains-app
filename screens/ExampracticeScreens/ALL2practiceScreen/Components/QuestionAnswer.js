import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import QuizMathView from '../../../../MathViewComponents/QuizMathView';
import QuizOptionMathView from '../../../../MathViewComponents/QuizOptionMathView';

const QuestionAnswer = ({
  subject,
  question,
  index,
  total,
  selectedOptions,
  setSelectedOptions,
  setScore,
  questionTimers,
  setQuestionTimers,
  setModalVisible,
  setPassage,
  activeSubject,
  activeIndex,
}) => {
  const [correctIndexes, setCorrectIndexes] = useState([]);
  const intervalRef = useRef(null);

  const isLatex = (str) => {
    if (typeof str !== 'string') return false;
    const latexPatterns = [
      /\\frac/,
      /\\sqrt/,
      /\\begin\{.*?\}/,
      /\\end\{.*?\}/,
      /\\[a-zA-Z]+/,
      /\$.*?\$/,
      /\\\(|\\\)/,
      /\\\[|\\\]/,
    ];
    return latexPatterns.some((pattern) => pattern.test(str));
  };

   const formatText = (text) => {
    if (typeof text !== 'string') return text;

    const trimmed = text.trim();

    // Split into parts: __bold__, _underline_, #italic#
    const parts = trimmed.split(/(__[^_]+__|_[^_]+_|#[^#]+#)/g);

    return parts.map((part, index) => {
      // Bold: __word__
      if (part.startsWith('__') && part.endsWith('__') && part.length > 4) {
        const cleanText = part.slice(2, -2);
        return (
          <Text key={index} style={{ fontWeight: 'bold' }}>
            {cleanText}
          </Text>
        );
      }
      // Underline: _word_
      else if (part.startsWith('_') && part.endsWith('_') && part.length > 2) {
        const cleanText = part.slice(1, -1);
        return (
          <Text key={index} style={{ textDecorationLine: 'underline' }}>
            {cleanText}
          </Text>
        );
      }
      // Italics: #word#
      else if (part.startsWith('#') && part.endsWith('#') && part.length > 2) {
        const cleanText = part.slice(1, -1);
        return (
          <Text key={index} style={{ fontFamily: Fonts.italic }}>
            {cleanText}
          </Text>
        );
      }
      // Normal
      else {
        return <Text key={index}>{part}</Text>;
      }
    });
  };

  const selected = selectedOptions?.[subject]?.[index] || null;

  const handleSelect = (optionKey) => {
    const selectedKey = optionKey?.toLowerCase();
    const correct = question.correct_option?.toLowerCase();
    const prevSelected = selectedOptions?.[subject]?.[index]?.toLowerCase();

    setSelectedOptions((prev) => ({
      ...prev,
      [subject]: {
        ...(prev[subject] || {}),
        [index]: optionKey,
      },
    }));

    const isAlreadyCorrect = correctIndexes.includes(index);
    const isNowCorrect = selectedKey === correct;

    if (isNowCorrect && !isAlreadyCorrect) {
      setScore((prev) => ({
        ...prev,
        [subject]: (prev[subject] || 0) + 1,
      }));
      setCorrectIndexes((prev) => [...prev, index]);
    } else if (!isNowCorrect && isAlreadyCorrect) {
      setScore((prev) => ({
        ...prev,
        [subject]: Math.max((prev[subject] || 1) - 1, 0),
      }));
      setCorrectIndexes((prev) => prev.filter((i) => i !== index));
    }
  };

useFocusEffect(
  useCallback(() => {
    // Only set up timer for active question when screen is focused
    if (subject !== activeSubject || index !== activeIndex) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setQuestionTimers((prev) => ({
        ...prev,
        [subject]: {
          ...(prev[subject] || {}),
          [index]: ((prev[subject]?.[index] || 0) + 1),
        },
      }));
    }, 1000);

    return () => {
      // Cleanup when screen loses focus or component unmounts
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [activeSubject, activeIndex, subject, index, setQuestionTimers])
);

  useEffect(() => {
  console.log("Timers:", questionTimers);
}, [questionTimers]);

  // ✅ Normalize question structure if needed
  const buildOptions = () => {
    if (!question) return [];
    if (Array.isArray(question.options)) return question.options;

    // Handle case when options are in option_a, option_b...
    const keys = ['A', 'B', 'C', 'D'];
    return keys
      .map((key) => {
        const text = question[`option_${key.toLowerCase()}`];
        if (!text) return null;
        return { key, text };
      })
      .filter(Boolean);
  };

  const options = buildOptions();

  if (!question || !question.question || options.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.qNumber}>Loading question...</Text>
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.qNumber}>Question {index + 1}/{total}</Text>

        {isLatex(question.question) ? (
          <QuizMathView key={`math-${index}`} latex={question.question} />
        ) : (
          <>
          {question.passage && (
            <Text style={styles.viewPassage} onPress={()=> {
              setModalVisible(true); 
              setPassage(question.passage);
            }}>{question.topic == "Comprehension Passage"? "View Comprehension": "View Cloze" }</Text>
          )}
          {question?.question_image && (
            <Image source={{uri : question?.question_image}} style={{ width: '100%', height: 180, resizeMode: 'contain' }} />
          )}
          {question?.group_id === "reading_text" && (
            <Text style={[styles.question, {fontSize: wp("3.5%"), color: Colors.orangespecial}]}>
              This question is from "The Lekki Headmaster"
            </Text>
          )}
          <Text style={styles.question}>{formatText(question.question)}</Text>
          </>
        )}

        {options.map((option) => {
          const isSelected = selected === option.key;
          return (
            <TouchableOpacity
              key={option.key}
              style={[styles.option, isSelected && styles.selectedOption]}
              onPress={() => handleSelect(option.key)}
            >
              <View style={styles.optionContent}>
                <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}>
                  {isSelected && <View style={styles.radioInner} />}
                </View>
                {isLatex(option.text) ? (
                  <QuizOptionMathView
                    key={`option-${index}-${option.key}`}
                    latex={option.text}
                    style={styles.optionMathText}
                  />
                ) : (
                  <Text style={styles.optionText}>{formatText(option.text)}</Text>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default QuestionAnswer;

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    alignItems: 'center',
  },
  container: {
    width: '95%',
    maxWidth: 500,
    backgroundColor: '#ededee',
    borderRadius: 10,
    paddingVertical: wp("4%"),
    paddingHorizontal: wp("4%"),
    marginTop: wp("5%"),
  },
  qNumber: {
    fontSize: wp("4.2%"),
    marginBottom: wp("2%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  },
  viewPassage: {
    fontSize: wp("4.5%"),
    marginBottom: wp("2%"),
    fontFamily: Fonts.secondary,
    color: Colors.orangespecial,
    textDecorationLine: 'underline',
  },
  question: {
    fontSize: wp("4.5%"),
    marginBottom: wp("6%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  },
  option: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  selectedOption: {
    borderWidth: 1.5,
    borderColor: '#ccc',
    backgroundColor: Colors.bgsecondary,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#aaa',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: Colors.orangespecial,
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.orangespecial,
  },
  optionText: {
    fontSize: wp("4.5%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    flexShrink: 1,
    flex: 1,
    flexWrap: 'wrap',
  },
  optionMathText: {
    flex: 1,
    marginLeft: 10,
  },
});

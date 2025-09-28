import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import QuizMathView from '../../../../MathViewComponents/QuizMathView';
import QuizOptionMathView from '../../../../MathViewComponents/QuizOptionMathView';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const QuestionAnswer = ({
  questionsList, 
  index, 
  score, 
  setScore, 
  selectedOptions, 
  setSelectedOptions,
  setModalVisible,
  setQuestionTimers,
  setPassage,
}) => {

  const [correctIndexes, setCorrectIndexes] = useState([]);
  const intervalRef = useRef(null);

  useEffect(()=> console.log(questionsList), []);

  const isLatex = (str) => {
  if (typeof str !== 'string') return false;

  // Require at least one known LaTeX command or math environment
  const latexPatterns = [
    /\\frac/,         // \frac
    /\\sqrt/,         // \sqrt
    /\\begin\{.*?\}/, // \begin{...}
    /\\end\{.*?\}/,   // \end{...}
    /\\[a-zA-Z]+/,    // any \command
    /\$.*?\$/,        // $...$
    /\\\(|\\\)/,      // \( or \)
    /\\\[|\\\]/       // \[ or \]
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

  const question = questionsList[index];
  const options = [
    { key: 'A', text: question.option_a },
    { key: 'B', text: question.option_b },
    { key: 'C', text: question.option_c },
    { key: 'D', text: question.option_d },
  ];

  const selected = selectedOptions[index] || null;

  const handleSelect = (optionKey) => {
    const selected = optionKey?.toLowerCase();
    const correct = question.correct_option?.toLowerCase();
    const prevSelected = selectedOptions[index]?.toLowerCase();

    setSelectedOptions((prev) => ({
      ...prev,
      [index]: optionKey,
    }));

    const isAlreadyCorrect = correctIndexes.includes(index);
    const isNowCorrect = selected === correct;

    if (isNowCorrect && !isAlreadyCorrect) {
      setScore((prev) => prev + 1);
      setCorrectIndexes((prev) => [...prev, index]);
    } else if (!isNowCorrect && isAlreadyCorrect) {
      setScore((prev) => Math.max(prev - 1, 0));
      setCorrectIndexes((prev) => prev.filter((i) => i !== index));
    }
  };

  // ⏱ Start timer on question entry
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setQuestionTimers((prev) => ({
        ...prev,
        [index]: (prev[index] || 0) + 1,
      }));
    }, 1000);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [index]);

  if (
    !Array.isArray(questionsList) ||
    questionsList.length === 0 ||
    !questionsList[index]
  ) {
    return (
      <View style={styles.container}>
        <Text style={styles.qNumber}>Loading question...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.qNumber}>Question {index + 1}/{questionsList.length}</Text>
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
  );
};

export default QuestionAnswer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ededee',
    padding: 2,
    justifyContent: 'center',
    marginTop: wp("5%"),
    paddingHorizontal: wp("1%"),
  },
  qNumber: {
    fontSize: wp("4.2%"),
    marginVertical: wp("4%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  },
  question: {
    fontSize: wp("4.5%"),
    marginBottom: wp("6%"),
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
  option: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 15,
  },
  selectedOption: {
    borderWidth: 1.5,
    borderColor: "#ccc",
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

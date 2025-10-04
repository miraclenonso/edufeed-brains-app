import { StyleSheet, Text, View, TouchableOpacity, Image, Pressable, ToastAndroid } from 'react-native';
import React, { useState, useEffect } from 'react';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { GoogleGenAI } from '@google/genai';
import LottieView from 'lottie-react-native';
import NetInfo from '@react-native-community/netinfo';
import ShimmerLoading2 from './ShimmerLoading2';

// Initialize the Gemini API
const GEMINI_API_KEY = 'AIzaSyDqbLCTz7RksW1K0L3o0t2B10BENBy_wxA';
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });


const initialQuestions = [
  {
    question: 'What is matter?',
    options: [
      { key: 'A', text: 'Anything that has volume only' },
      { key: 'B', text: 'Anything that has mass and occupies space' },
      { key: 'C', text: 'Anything that has weight' },
      { key: 'D', text: 'Anything that reflects light' },
    ],
    answer: 'B',
  },
  {
    question: 'Which of these is NOT a state of matter?',
    options: [
      { key: 'A', text: 'Solid' },
      { key: 'B', text: 'Liquid' },
      { key: 'C', text: 'Gas' },
      { key: 'D', text: 'Smoke' },
    ],
    answer: 'D',
  },
];

const NotePracticeMCQ = ({
  htmlContent, 
  setModalVisible,
  questions, 
  setQuestions,
  flagged,
  setFlagged
}) => {

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    // Check internet connection first
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
      if (!state.isConnected) {
        setError('No internet connection. Please check your network and try again.');
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const generateMCQs = async () => {
      try {
        setLoading(true);
        
        // Check connection again before making the API call
        const netState = await NetInfo.fetch();
        if (!netState.isConnected) {
          throw new Error('No internet connection');
        }

        const prompt = `
          Generate 10 multiple choice questions based on the note below:

          ${htmlContent}

          Do not generate questions outside the content of the note.
          
          Each question should have 4 options (A, B, C, D) and indicate the correct answer. 
          Format each question as a JSON array like this example:

          [
            {
              "question": "What is matter?",
              "options": [
                { "key": "A", "text": "Anything that has volume only" },
                { "key": "B", "text": "Anything that has mass and occupies space" },
                { "key": "C", "text": "Anything that has weight" },
                { "key": "D", "text": "Anything that reflects light" }
              ],
              "answer": "B"
            }
          ]

          Return ONLY the JSON array with 10 questions. No additional text or explanation.
        `;

        const response = await ai.models.generateContent({
          model: 'gemini-2.0-flash-001',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
          },
        });

        const shuffleOptions = (options, correctAnswer) => {
          // Clone the array
          const shuffled = [...options];
  
          // Fisher–Yates shuffle
          for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
          }

          // Reassign new keys A-D
          const keys = ['A', 'B', 'C', 'D'];
          let newAnswer = null;
          const newOptions = shuffled.map((opt, idx) => {
          const newKey = keys[idx];
          if (opt.key === correctAnswer) {
            newAnswer = newKey; // Track new correct answer key
          }
          return { ...opt, key: newKey };
        });

        return { newOptions, newAnswer };
      };


        const text = response.text;
        let generatedQuestions;
        try {
          generatedQuestions = JSON.parse(text);
        } catch (parseError) {
          throw new Error('Failed to parse API response as JSON');
        }

        if (!Array.isArray(generatedQuestions) || generatedQuestions.length === 0) {
          throw new Error('Invalid or empty questions returned from API');
        }

        // Shuffle each question's options + update correct answer
        generatedQuestions = generatedQuestions.map(q => {
          const { newOptions, newAnswer } = shuffleOptions(q.options, q.answer);
          return { ...q, options: newOptions, answer: newAnswer };
        });

        setQuestions(generatedQuestions);
        setFlagged(false);
        setError(null);
      } catch (err) {
        console.error('Error generating MCQs:', err);
        
        let errorMessage = 'Failed to load questions. Please try again later.';
        if (err.message.includes('No internet connection')) {
          errorMessage = 'No internet connection. Please check your network and try again.';
        } else if (err.message.includes('Failed to parse')) {
          errorMessage = 'Error processing questions. Using default questions instead.';
        } else if (err.message.includes('Invalid or empty questions')) {
          errorMessage = 'Received invalid questions. Using default questions instead.';
        }

        setError(errorMessage);
        setQuestions(initialQuestions); // Fallback to default questions
      } finally {
        setLoading(false);
      }
    };

    if (isConnected) {
      generateMCQs();
    }
  }, [isConnected]);

  const currentQuestion = questions[currentIndex];

  const handleSelect = (key) => {
    if (answered) return;
    setSelected(key);
    setAnswered(true);
    if (key === currentQuestion.answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setQuestions(initialQuestions);
    setCurrentIndex(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setShowResult(false);
    
    // This will trigger the useEffect to regenerate questions
    NetInfo.fetch().then(state => {
      setIsConnected(state.isConnected);
    });
  };

  const handleFlag = () => {
    if (!flagged) {
      setModalVisible(true)
    } else {
      ToastAndroid.show("You have flagged this question set already", ToastAndroid.SHORT)
    }
  }

  if (loading) {
    return <ShimmerLoading2/>;
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centerContainer]}>
        <LottieView 
          style={{width: wp('30%'), height: wp('30%')}} 
          source={require("../../../../assets/lottie/no-internet.json")} 
          autoPlay 
          loop 
        />
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retryButton} onPress={handleRetry}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </Pressable>
      </View>
    );
  }

  if (showResult) {
    return (
      <View style={[styles.container, styles.centerContainer]}>
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Quiz Completed</Text>
  
          <Text style={styles.resultText}>
            You got {score} out of {questions.length}
          </Text>
  
          <Text style={styles.feedbackText}>
            {score === questions.length
              ? "Excellent! You nailed it."
              : score > questions.length / 2
              ? "Good job! You can still improve."
              : "Keep practicing, you'll get better!"}
          </Text>
  
          <TouchableOpacity
            style={styles.retryBtn}
            onPress={() => {
              setCurrentIndex(0);
              setSelected(null);
              setAnswered(false);
              setScore(0);
              setShowResult(false);
            }}
          >
            <Text style={styles.retryBtnText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }  

  if (questions.length === 0) {
    return (
      <View style={[styles.container, styles.centerContainer]}>
        <Text style={styles.errorText}>No questions available</Text>
        <Pressable style={styles.retryButton} onPress={handleRetry}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.questionHeader}>
        <Text style={styles.qNumber}>Question {currentIndex + 1}/{questions.length}</Text>
  
        <TouchableOpacity style={styles.flagContainer} onPress={handleFlag}>
          <Text style={[styles.flagText, flagged && {color: Colors.fontprimary} ]}>{flagged? 'Flagged' : 'Flag'}</Text>
          <Image style={[styles.flagIcon, flagged && {tintColor: Colors.fontprimary}]} source={flagged? require("../../../../assets/images/PracticeIcons/flagged_icon.png"): require("../../../../assets/images/PracticeIcons/flag_icon.png")} />
        </TouchableOpacity>
      </View>

      <Text style={styles.question}>{currentQuestion.question}</Text>

      {currentQuestion.options.map((option) => {
        const isSelected = selected === option.key;
        const isCorrect = currentQuestion.answer === option.key;
        const showCorrect = answered && isCorrect;
        const showWrong = answered && isSelected && !isCorrect;

        let optionStyle = styles.option;
        if (showCorrect) optionStyle = styles.correctOption;
        else if (showWrong) optionStyle = styles.wrongOption;
        else if (isSelected) optionStyle = styles.selectedOption;

        return (
          <TouchableOpacity
            key={option.key}
            style={[styles.option, optionStyle]}
            onPress={() => handleSelect(option.key)}
            disabled={answered}
          >
            <View style={styles.optionContent}>
              <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}>
                {isSelected && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.optionText}>{option.text}</Text>
            </View>
          </TouchableOpacity>
        );
      })}

      {answered && (
        <Pressable style={styles.nextContainer} onPress={handleNext}>
          <Text style={styles.nextText}>
            {currentIndex + 1 === questions.length ? 'FINISH' : 'NEXT'}
          </Text>
          <Image
            style={styles.arrowIcon}
            source={require('../../../../assets/images/OtherIcons/right-arrow.png')}
          />
        </Pressable>
      )}
    </View>
  );
};

export default NotePracticeMCQ;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ededee',
    padding: 16,
  },
  centerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  qNumber: {
    fontSize: wp('4.2%'),
    marginVertical: wp('4%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    alignSelf: 'flex-start',
  },
  question: {
    fontSize: wp('4.5%'),
    marginBottom: wp('6%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    alignSelf: 'flex-start',
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: wp('4%'),
  },
  flagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagText: {
    fontSize: wp('4%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
    marginRight: wp('2%'),
  },
  flagIcon: {
    width: wp('4.5%'),
    height: wp('4.5%'),
    tintColor: Colors.fontsecondary,
  },
  option: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 15,
    width: '100%',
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
    fontSize: wp('4.5%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    flexShrink: 1,
    flex: 1,
    flexWrap: 'wrap',
  },
  correctOption: {
    borderWidth: 1.5,
    borderColor: 'green',
    backgroundColor: '#d4f8d4',
  },
  wrongOption: {
    borderWidth: 1.5,
    borderColor: 'red',
    backgroundColor: '#fddddd',
  },
  nextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: wp('5%'),
    width: '100%',
  },
  nextText: {
    fontSize: wp('3.8%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    marginRight: wp('2%'),
  },
  arrowIcon: {
    width: wp('7%'),
    height: wp('7%'),
    tintColor: Colors.fontprimary,
    resizeMode: 'cover',
  },
  loadingText: {
    fontSize: wp('4%'),
    marginTop: 20,
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  },
  errorText: {
    fontSize: wp('4%'),
    fontFamily: Fonts.secondary,
    color: 'red',
    textAlign: 'center',
    marginHorizontal: wp('5%'),
    marginBottom: wp('5%'),
  },
  resultText: {
    fontSize: wp('5%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: Colors.orangespecial,
    paddingHorizontal: wp('6%'),
    paddingVertical: wp('3%'),
    borderRadius: 8,
    marginTop: wp('5%'),
  },
  retryButtonText: {
    color: 'white',
    fontSize: wp('4%'),
    fontFamily: Fonts.secondary,
  },
  resultCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '90%',
    alignItems: 'center',
    justifyContent: 'center',
    height: '50%',
  },
  resultTitle: {
    fontSize: wp("5%"),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
    marginBottom: wp("6%"),
  },
  resultText: {
    fontSize: wp("4.5%"),
    fontFamily: Fonts.secondary,
    color: Colors.primary,
    marginBottom: wp("3%"),
  },
  feedbackText: {
    fontSize: wp("4.2%"),
    fontFamily: Fonts.secondary,
    color: Colors.orangespecial,
    marginBottom: wp("6%"),
    textAlign: "center",
  },
  retryBtn: {
    backgroundColor: Colors.orangespecial,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryBtnText: {
    color: '#fff',
    fontFamily: Fonts.secondary,
    fontSize: wp("4.2%"),
    textAlign: 'center',
  },  
});
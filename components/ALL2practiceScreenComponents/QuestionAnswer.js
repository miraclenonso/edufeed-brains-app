import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const QuestionAnswer = ({ question, index, total }) => {
  const [selected, setSelected] = useState(null);

  const getOptionStyle = (key) => {
    return key === selected ? [styles.option, styles.selectedOption] : styles.option;
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.qNumber}>Question {index + 1}/{total}</Text>
        <Text style={styles.question}>{question.question}</Text>
        {question.options.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={getOptionStyle(option.key)}
            onPress={() => setSelected(option.key)}
          >
            <Text style={styles.optionText}>{option.key}. {option.text}</Text>
          </TouchableOpacity>
        ))}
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
  question: {
    fontSize: wp("4.5%"),
    marginBottom: wp("6%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  },
  option: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 13,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  selectedOption: {
    borderWidth: 2,
    borderColor: '#aaa',
    backgroundColor: '#f5f5f5',
  },
  optionText: {
    fontSize: wp("4.5%"),
    color: Colors.fontprimary,
    fontFamily: Fonts.secondary,
  },
});

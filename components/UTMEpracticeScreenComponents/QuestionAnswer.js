import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'

const QuestionAnswer = () => {
  const [selected, setSelected] = useState(null);

  const question = 'Which of the following represents the correct chemical formula for the substance commonly known as water, which is essential for all known forms of life?';
  const options = [
    { key: 'A', text: 'CO2' },
    { key: 'B', text: 'H2O' },
    { key: 'C', text: 'O2' },
    { key: 'D', text: 'NaCl' },
  ];

  const getOptionStyle = (key) => {
    return key === selected
      ? [styles.option, styles.selectedOption]
      : styles.option;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.qNumber}>Question 1/40</Text>
      <Text style={styles.question}>{question}</Text>
      {options.map((option) => (
        <TouchableOpacity
          key={option.key}
          style={getOptionStyle(option.key)}
          onPress={() => setSelected(option.key)}
        >
          <Text style={styles.optionText}>
            {option.key}. {option.text}
          </Text>
        </TouchableOpacity>
      ))}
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
  },
  qNumber: {
    fontSize: wp("4.2%"),
    marginVertical: wp("4%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    paddingHorizontal: wp("1%"),
  },
  question: {
    fontSize: wp("4.5%"),
    marginBottom: wp("5%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    paddingHorizontal: wp("1%"),
  },
  option: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginBottom: 12,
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

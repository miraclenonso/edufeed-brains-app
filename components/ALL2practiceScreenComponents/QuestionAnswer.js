import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const QuestionAnswer = ({ question, index, total }) => {
  const [selected, setSelected] = useState(null);

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.qNumber}>Question {index + 1}/{total}</Text>
        <Text style={styles.question}>{question.question}</Text>

        {question.options.map((option) => {
          const isSelected = selected === option.key;
          return (
            <TouchableOpacity
              key={option.key}
              style={[styles.option, isSelected && styles.selectedOption]}
              onPress={() => setSelected(option.key)}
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
});

import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Animated } from 'react-native';
import React, { useRef } from 'react';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';

const subjectsData = [
  { name: 'Mathematics', color: '#BFDBFE' }, // Soft blue
  { name: 'English', color: '#FECACA' }, // Soft pink
  { name: 'Physics', color: '#BBF7D0' }, // Soft green
  { name: 'Chemistry', color: '#FBCFE8' }, // Soft magenta
  { name: 'Biology', color: '#A7F3D0' }, // Soft mint
  { name: 'Economics', color: '#FEF9C3' }, // Soft yellow
  { name: 'Government', color: '#D1D5FB' }, // Soft purple
  { name: 'Account', color: '#F5D0FE' }, // Soft lavender
  { name: 'Geography', color: '#BAE6FD' }, // Soft sky
  { name: 'CRS', color: '#D9F99D' }, // Soft lime
];

const SubjectSelector = ({userInput, setUserInput}) => {
  const scaleAnims = subjectsData.map(() => useRef(new Animated.Value(1)).current);

  const handlePressIn = (index) => {
    Animated.spring(scaleAnims[index], {
      toValue: 0.95,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = (index) => {
    Animated.spring(scaleAnims[index], {
      toValue: 1,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>
        Choose a subject.
      </Text>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.subjectsContainer}>
          {subjectsData.map((subject, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.chip, { backgroundColor: subject.color }]}
              onPress={()=> setUserInput(`My ${subject.name} question is`)}
              onPressIn={() => handlePressIn(index)}
              onPressOut={() => handlePressOut(index)}
              accessibilityLabel={`Select ${subject.name}`}
              accessibilityHint={`Tap to choose ${subject.name} for learning`}
            >
              <Animated.View style={[styles.chipContent, { transform: [{ scale: scaleAnims[index] }] }]}>
                <Text style={styles.chipText}>{subject.name}</Text>
              </Animated.View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default SubjectSelector;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDEDEE', // Matches provided background
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('3%'),
    marginTop: wp("7%"),
  },
  greeting: {
    fontSize: hp('2%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary, // Dark gray for contrast
    textAlign: 'center',
    lineHeight: hp('4%'),
    marginBottom: hp('3%'),
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
  },
  subjectsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingBottom: hp('2%'),
  },
  chip: {
    borderRadius: 20,
    paddingVertical: hp('1.1%'),
    paddingHorizontal: wp('2.9%'),
    margin: wp('2%'),
    borderWidth: 0.5,
    borderColor: '#E5E7EB', // Light border for definition
    elevation: 1, // Minimal elevation
    overflow: 'hidden',
  },
  chipContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipText: {
    fontSize: hp('2.0%'),
    fontFamily: Fonts.secondary,
    fontWeight: '500',
    color: Colors.fontprimary, // Darker text for readability
  },
});
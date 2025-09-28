import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import React from 'react';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';

const PreviousNext = ({ onNext, onPrevious, currentIndex, totalQuestions }) => {
  return (
    <View style={styles.mainBG}>
      <Pressable
        style={styles.firstUI}
        onPress={onPrevious}
        disabled={currentIndex === 1}
      >
        <Image
          style={[
            styles.ICON,
            { opacity: currentIndex === 1 ? 0 : 1 }
          ]}
          source={require("../../../../assets/images/OtherIcons/left-arrow.png")}
        />
        <Text
          style={[
            styles.TXT,
            { opacity: currentIndex === 1 ? 0 : 1 }
          ]}
        >
          BACK
        </Text>
      </Pressable>

      {/* Styled Solution Button */}
      <Pressable style={styles.middleUI} onPress={() => global.openExplanationSheet?.()}>
        <Text style={styles.solutionTXT}>VIEW EXPLANATION</Text>
      </Pressable>

      <Pressable
        style={styles.thirdUI}
        onPress={onNext}
        disabled={currentIndex === totalQuestions}
      >
        <Text
          style={[
            styles.TXT,
            { opacity: currentIndex === totalQuestions ? 0 : 1 }
          ]}
        >
          NEXT
        </Text>
        <Image
          style={[
            styles.ICON,
            { opacity: currentIndex === totalQuestions ? 0 : 1 }
          ]}
          source={require("../../../../assets/images/OtherIcons/right-arrow.png")}
        />
      </Pressable>
    </View>
  );
};

export default PreviousNext;

const styles = StyleSheet.create({
  ICON: {
    width: wp("7%"),
    height: wp("7%"),
    tintColor: Colors.fontprimary,
    resizeMode: 'cover',
  },
  mainBG: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: wp("1%"),
    marginHorizontal: wp("1%"),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  firstUI: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thirdUI: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  middleUI: {
    backgroundColor: Colors.orangespecial,
    paddingVertical: wp("1.5%"),
    paddingHorizontal: wp("4%"),
    borderRadius: wp("1.5%"),
    marginHorizontal: wp("2%"),
  },
  TXT: {
    fontSize: wp("3.8%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  },
  solutionTXT: {
    fontSize: wp("3%"),
    fontFamily: Fonts.secondary,
    color: '#ffffff',
  },
});

import { StatusBar, View, StyleSheet, ScrollView, Pressable, Text } from 'react-native';
import React, { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import Header from '../../components/UTMEpracticeScreenComponents/Header';
import Header2 from '../../components/UTMEpracticeScreenComponents/Header2';
import Calculator from '../../components/UTMEpracticeScreenComponents/Calculator';
import QuestionAnswer from '../../components/UTMEpracticeScreenComponents/QuestionAnswer';

const UTMEpracticeScreen = ({ navigation }) => {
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

  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"} />
      <View style={{ flex: 1 }}>
        <Header
          navigation={navigation}
          duration={1800}
          onTimeUp={() => console.log("Time's up!")}
        />

        <Header2 open={() => global.openCalculator?.()} />

        <ScrollView
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Other screen content goes here */}
          <QuestionAnswer/>
        </ScrollView>
      </View>

      {/* Render Calculator here at root level so overlay can work */}
      <Calculator />
    </View>
  );
};

export default UTMEpracticeScreen;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
    paddingTop: wp("1.5%"),
    paddingHorizontal: wp("6%"),
  },
  floatingCalcBtn: {
    position: 'absolute',
    bottom: wp("5%"),
    right: wp("5%"),
    backgroundColor: Colors.orangespecial || '#f90',
    width: wp("14%"),
    height: wp("14%"),
    borderRadius: wp("7%"),
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  calcText: {
    fontSize: wp("6%"),
    color: '#fff',
  },
});

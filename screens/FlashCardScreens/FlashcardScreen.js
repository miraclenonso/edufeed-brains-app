import { StatusBar, View, StyleSheet, BackHandler } from 'react-native';
import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import Header from '../../components/FlashcardScreenComponents/Header';
import FlashCardList from '../../components/FlashcardScreenComponents/Card';
import Options from '../../components/FlashcardScreenComponents/Options';
import { SafeAreaView } from 'react-native-safe-area-context';

const FlashcardScreen = ({ navigation, route }) => {

  const { tableName, subject, topic, questionCount } = route.params;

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

  //FOR MOVING BACK

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        navigation.goBack(); // Go back to the previous screen
        return true; // Indicate we handled the back press
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [navigation])
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Main Content */}
      <View style={styles.mainBG}>
        <StatusBar backgroundColor={Colors.bgprimary} barStyle="dark-content" />
        <Header navigation={navigation} />
        <FlashCardList tableName={tableName} subject={subject} topic={topic} questionCount={questionCount} />
      </View>
      <Options/>
    </SafeAreaView>
  );
};

export default FlashcardScreen;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
    paddingTop: wp("1.5%"),
    paddingHorizontal: wp("6%"),
  },
})
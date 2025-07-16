import { StatusBar, View, StyleSheet, BackHandler } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import Colors from '../../themes/colors'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import Header from '../../components/FlashCardPreviewScreenComponents/Header'
import Description from '../../components/FlashCardPreviewScreenComponents/Description'
import Body from '../../components/FlashCardPreviewScreenComponents/Body'

const FlashcardPreviewScreen = ({ navigation }) => {

    const [subject, setSubject] = useState("English Language");
    const [topic, setTopic] = useState("Comprehension");
    const [question, setQuestion] = useState("20");

  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor(Colors.bgprimary, false); // Or whatever color Home should have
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
        navigation.navigate("HomeScreen"); // Go back to the previous screen
        return true; // Indicate we handled the back press
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [navigation])
  );

  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <Header navigation={navigation} />
      <View style={{flex: 1}}>
        <Description/>
        <Body navigation={navigation} subject={subject} setSubject={setSubject} topic={topic} setTopic={setTopic} question={question} setQuestion={setQuestion} />
      </View>
    </View>
  )
}

export default FlashcardPreviewScreen;

const styles = StyleSheet.create({
  mainBG: {
        flex: 1,
        backgroundColor: Colors.bgprimary,
        paddingTop: wp("1.5%"),
        paddingHorizontal: wp("6%"),
    },
})
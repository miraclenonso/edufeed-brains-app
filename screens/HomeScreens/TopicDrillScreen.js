import { StatusBar, View, StyleSheet, ScrollView } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import Colors from '../../themes/colors'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import Header from '../../components/TopicDrillScreenComponents/Header'
import Description from '../../components/TopicDrillScreenComponents/Description'
import Body from '../../components/TopicDrillScreenComponents/Body'

const TopicDrillScreen = ({ navigation }) => {

    const [subject, setSubject] = useState("English Language");
    const [topic, setTopic] = useState("Comprehension");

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

  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <Header navigation={navigation} />
      <View style={{flex: 1}}>
        <Description/>
        <Body subject={subject} setSubject={setSubject} topic={topic} setTopic={setTopic} />
      </View>
    </View>
  )
}

export default TopicDrillScreen;

const styles = StyleSheet.create({
  mainBG: {
        flex: 1,
        backgroundColor: Colors.bgprimary,
        paddingTop: wp("1.5%"),
        paddingHorizontal: wp("6%"),
    },
})
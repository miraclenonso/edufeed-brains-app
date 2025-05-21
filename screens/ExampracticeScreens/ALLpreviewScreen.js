import { StatusBar, Text, View, StyleSheet, ScrollView } from 'react-native'
import React, { useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import Colors from '../../themes/colors'
import Header from '../../components/ALLpreviewScreenComponents/Header'
import Body from '../../components/ALLpreviewScreenComponents/Body'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";

const ALLpreviewScreen = ({navigation, route}) => {

  const { mode, time, time2, question, level, selectedSubject, selectedSubjects, exam } = route.params;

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
      <View style={{flex: 1}}>
        <Header navigation={navigation}/>
        <ScrollView contentContainerStyle={{paddingBottom: 40}} showsVerticalScrollIndicator={false}>
          <Body navigation={navigation} mode={mode} level={level} time={time} time2={time2} question={question} exam={exam} selectedSubjects={( level === "Higher Institution" || exam === "WAEC" || exam === "NECO" || exam === "BECE" || exam === "NCEE") ? [selectedSubject] : selectedSubjects} />
        </ScrollView>
      </View>
    </View>
  )
}

export default ALLpreviewScreen;

const styles = StyleSheet.create({
  mainBG: {
        flex: 1,
        backgroundColor: Colors.bgprimary,
        paddingTop: wp("1.5%"),
        paddingHorizontal: wp("6%"),
    },
})
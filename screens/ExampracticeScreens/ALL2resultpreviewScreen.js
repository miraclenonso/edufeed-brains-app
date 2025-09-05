import { StatusBar, View, StyleSheet, ScrollView, BackHandler } from 'react-native'
import React, { useCallback, useEffect } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import Colors from '../../themes/colors'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import Header from '../../components/ALL2resultpreviewScreenComponents/Header'
import Body from '../../components/ALL2resultpreviewScreenComponents/Body'
import generateTopicBreakdownForFourSubjects from '../../utils/ExamPractice/generateTopicBreakdownForFourSubjects'
import { SafeAreaView } from 'react-native-safe-area-context'

const ALL2resultpreviewScreen = ({navigation, route}) => {

  const {scores, timeTaken, attemptedSkipped, questionsList, selectedOptions, timeData, selectedSubjects} = route.params;

  const topicBreakdown = generateTopicBreakdownForFourSubjects(questionsList, selectedSubjects, selectedOptions);

  useEffect(()=> console.log(questionsList), []);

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

  // FOR BACK PRESS 
  
  useEffect(() => {
    const backAction = () => {
       navigation.navigate("PracticeScreen");
       return true;
     };
    
    const backHandler = BackHandler.addEventListener(
       'hardwareBackPress',
       backAction
    );
    
    return () => backHandler.remove(); // Cleanup on unmount
  }, []);

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <View style={{flex: 1}}>
        <Header navigation={navigation}/>
        <ScrollView contentContainerStyle={{paddingBottom: 40}} showsVerticalScrollIndicator={false}>
          <Body 
            navigation={navigation}
            scores={scores}
            timeTaken={timeTaken}
            attemptedSkipped={attemptedSkipped}
            questionsList={questionsList}
            selectedOptions={selectedOptions}
            selectedSubjects={selectedSubjects}
            timeData={timeData}
            topicBreakdown={topicBreakdown}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  )
}

export default ALL2resultpreviewScreen;

const styles = StyleSheet.create({
  mainBG: {
        flex: 1,
        backgroundColor: Colors.bgprimary,
        paddingTop: wp("1.5%"),
        paddingHorizontal: wp("6%"),
    },
})
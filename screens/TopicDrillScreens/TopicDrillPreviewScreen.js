import { StatusBar, Text, View, BackHandler, ScrollView } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import styles from '../../styles/NotesScreenStyles/NotesScreenStyle'
import Colors from '../../themes/colors'
import Header from '../../components/TopicDrillPreviewScreenComponents/Header'
import Description from '../../components/TopicDrillPreviewScreenComponents/Description'
import Body from '../../components/TopicDrillPreviewScreenComponents/Body'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import BottomMenu from '../../components/TopicDrillPreviewScreenComponents/BottomMenu'
import { SafeAreaView } from 'react-native-safe-area-context'

const TopicDrillPreviewScreen = ({navigation}) => {

  const [subject, setSubject] = useState("English Language");
  const [topic, setTopic] = useState("Comprehension");
  const [question, setQuestion] = useState("20");

  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor("white", false); // Or whatever color Home should have
        } catch (error) {
          console.log('Failed to set navigation bar color:', error);
        }
      };

      setNavBarColor();
    }, [])
  );

  // FOR MOVING BACK
  useEffect(() => {
    const backAction = () => {
      BackHandler.exitApp(); // Instantly exit the app
      return true; // Prevent default navigation
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove(); // Clean up
  }, []);

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <Header navigation={navigation} />
      <View style={{flex: 1}}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Description/>
          <Body
            navigation={navigation}
            subject={subject}
            setSubject={setSubject}
            topic={topic}
            setTopic={setTopic}
            question={question}
            setQuestion={setQuestion}
          />
        </ScrollView>
      </View>
      <View style={styles.bottomUI}>
        <BottomMenu navigation={navigation} />
      </View>
    </SafeAreaView>
  )
}

export default TopicDrillPreviewScreen;
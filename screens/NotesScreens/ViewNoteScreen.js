import { StatusBar, Text, View, StyleSheet, BackHandler } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../themes/colors'
import Header from '../../components/ViewNoteScreenComponents/Header';
import Switch from '../../components/ViewNoteScreenComponents/Switch';
import Tab1 from '../../components/ViewNoteScreenComponents/Tab1';
import Tab2 from '../../components/ViewNoteScreenComponents/Tab2';
import FlagModal from '../../components/ViewNoteScreenComponents/FlagModal';
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import { SafeAreaView } from 'react-native-safe-area-context';
import { addToNoteHistory } from '../../storage/noteHistory';
import { getUserData } from '../../storage/userData';

const ViewNoteScreen = ({ navigation, route }) => {

  const {title, icon, subject} = route.params;

  const [currentTab, setCurrentTab] = useState("TAB1");
  const [htmlContent, setHtmlContent] = useState('');
  const [isWebViewLoading, setIsWebViewLoading] = useState(true);
  const [isModalVisible, setModalVisible] = useState(false);
  const [userId, setUserId] = useState('');
  const [questions, setQuestions] = useState([]);
  const [flagged, setFlagged] = useState(false);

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

  //FOR GETTING USER ID

  useFocusEffect(
      useCallback(() => {
        try {
          const localData = getUserData(); // ✅ MMKV fetch (already parsed JSON)
          if (localData) {
            setUserId(localData.id || '');
          }
        } catch (err) {
          console.error("❌ Error reading MMKV user data:", err);
        }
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

  //ADDING TO NOTE HISTORY 

  useEffect(() => {
    const noteItem = {
      title: title,
      icon: icon,
      subject: subject,
      grade: 'Exam Preparation',
      exam: 'UTME',
      timestamp: Date.now()  // optional, helpful for sorting
    };

    addToNoteHistory(noteItem);
  }, []);


  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <View style={{flex: 1}}>
        <Header title={title} navigation={navigation}/>
        <Switch setCurrentTab={setCurrentTab} isWebViewLoading={isWebViewLoading} />

        {currentTab === "TAB1" && (
          <>
          <Tab1 
            navigation={navigation} 
            title={title} 
            subject={subject} 
            htmlContent={htmlContent}
            setHtmlContent={setHtmlContent}
            isWebViewLoading={isWebViewLoading}
            setIsWebViewLoading={setIsWebViewLoading}
          />
          </>
        )}

        {currentTab === "TAB2" && (
          <>
          <Tab2 
            navigation={navigation}
            htmlContent={htmlContent}
            setModalVisible={setModalVisible}
            questions={questions}
            setQuestions={setQuestions}
            flagged={flagged}
            setFlagged={setFlagged}
          />
          </>
        )}

      </View>
      {isModalVisible && (
        <FlagModal 
          isVisible={isModalVisible} 
          onClose={() => setModalVisible(false)}
          userId={userId}
          questions={questions}
          setFlagged={setFlagged}
        />
      )}
    </SafeAreaView>
  )
}

export default ViewNoteScreen;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
    paddingTop: wp("1.5%"),
    paddingHorizontal: wp("6%"),
  },
})
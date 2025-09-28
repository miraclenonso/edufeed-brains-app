import { StatusBar, View, ScrollView, BackHandler, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useCallback, useState, useEffect } from 'react';
import { getUserData } from '../../../storage/userData';
import styles from '../../../styles/HomeScreenStyles/HomeScreenStyle';
import Colors from '../../../themes/colors';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import Header from './Components/Header';
import ImageSlider from './Components/ImageSlider';
import SearchBar from './Components/SearchBar';
import ClassesBasic from './Components/ClassesBasic';
import ClassesJSS from './Components/ClassesJSS';
import ClassesSS from './Components/ClassesSS';
import UTMEClasses from './Components/UTMEClasses';
import SubjBASIC from './Components/SubjBASIC';
import SubjJSS from './Components/SubjJSS';
import SubjSS from './Components/SubjSS';
import SubjUTME from './Components/SubjUTME';
import SubjHI from './Components/SubjHI';
import BottomMenu from './Components/BottomMenu';
import ClassesHI from './Components/ClassesHI';
import More from './Components/More';
import { useFocusEffect } from '@react-navigation/native';

const HomeScreen = ({ navigation }) => {

  const [selectedSemester, setSelectedSemester] = useState('1st Sem');
  const [name, setName] = useState('');
  const [exam, setExam] = useState('');
  const [userId, setUserId] = useState('');

  // 🔍 Load user data from MMKV when screen is focused
  useFocusEffect(
    useCallback(() => {
      try {
        const localData = getUserData(); // ✅ MMKV fetch (already parsed JSON)
        if (localData) {
          setName(localData.name || '');
          setExam(localData.exam || '');
          setUserId(localData.id || '');
        }
      } catch (err) {
        console.error("❌ Error reading MMKV user data:", err);
      }
    }, [])
  );

  useFocusEffect(
  useCallback(() => {
    const setNavBarColor = async () => {
      try {
        await changeNavigationBarColor("white", true); // Just an example
      } catch (error) {
        console.log('Failed to set nav color:', error);
      }
    };

    setNavBarColor();
  }, [])
);

  //FOR MOVING BACK 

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
    <SafeAreaView style={styles.mainBG} edges={['top', 'left', 'right']}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"} />
      <Header 
        navigation={navigation} 
        name={name} 
        exam={exam}
        userId={userId}
      />
      <ScrollView
        contentContainerStyle={styles.verticalUI}
        showsVerticalScrollIndicator={false}
      >
        <ImageSlider />
        <SearchBar navigation={navigation} />
        <UTMEClasses navigation={navigation} />
        <SubjUTME navigation={navigation} />
        <More navigation={navigation} />
      </ScrollView>

      <View style={styles.bottomUI}>
        <BottomMenu navigation={navigation} />
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

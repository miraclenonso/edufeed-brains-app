import { StatusBar, View, ScrollView, BackHandler } from 'react-native';
import React, { useCallback, useState, useEffect } from 'react';
import supabase from '../../supabase/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from '../../styles/HomeScreenStyles/HomeScreenStyle';
import Colors from '../../themes/colors';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import Header from '../../components/HomeScreenComponents/Header';
import ImageSlider from '../../components/HomeScreenComponents/ImageSlider';
import SearchBar from '../../components/HomeScreenComponents/SearchBar';
import ClassesBasic from '../../components/HomeScreenComponents/ClassesBasic';
import ClassesJSS from '../../components/HomeScreenComponents/ClassesJSS';
import ClassesSS from '../../components/HomeScreenComponents/ClassesSS';
import UTMEClasses from '../../components/HomeScreenComponents/UTMEClasses';
import SubjBASIC from '../../components/HomeScreenComponents/SubjBASIC';
import SubjJSS from '../../components/HomeScreenComponents/SubjJSS';
import SubjSS from '../../components/HomeScreenComponents/SubjSS';
import SubjUTME from '../../components/HomeScreenComponents/SubjUTME';
import SubjHI from '../../components/HomeScreenComponents/SubjHI';
import BottomMenu from '../../components/HomeScreenComponents/BottomMenu';
import ClassesHI from '../../components/HomeScreenComponents/ClassesHI';
import More from '../../components/HomeScreenComponents/More';
import { useFocusEffect } from '@react-navigation/native';

const HomeScreen = ({ navigation }) => {

  const [selectedSemester, setSelectedSemester] = useState('1st Sem');
  const [name, setName] = useState('');
  const [exam, setExam] = useState('');

useFocusEffect(
  useCallback(() => {
    const fetchUserInfo = async () => {
      try {
        // ✅ Try getting from AsyncStorage first
        const localData = await AsyncStorage.getItem('user_data');
        if (localData) {
          const parsed = JSON.parse(localData);
          setName(parsed.name || '');
          setExam(parsed.exam || '');
          return; // Exit early since we got the data
        }
  
        // ✅ Fallback: Fetch from Supabase if not in AsyncStorage
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  
        if (sessionData?.session?.user) {
          const userId = sessionData.session.user.id;
  
          const { data: userData, error: userError } = await supabase
            .from('users')
            .select('name, exam')
            .eq('id', userId)
            .single();
  
          if (!userError && userData) {
            setName(userData.name || '');
            setExam(userData.exam || '');
  
            // ✅ Save to AsyncStorage for next time
            await AsyncStorage.setItem('user_data', JSON.stringify(userData));
          } else {
            console.error("❌ Supabase error loading user data:", userError?.message);
          }
        }
      } catch (err) {
        console.error("❌ Unexpected error fetching user info:", err);
      }
    };
  
    fetchUserInfo();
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
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"} />
      <Header navigation={navigation} name={name} exam={exam} />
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
    </View>
  );
};

export default HomeScreen;

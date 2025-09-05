import { Text, View, StatusBar, Pressable, Keyboard, ActivityIndicator, ToastAndroid, Animated, ImageBackground, TouchableOpacity } from 'react-native';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors';
import styles from '../../styles/AuthenticationScreenStyles/SignupTwoStyle';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import Header from '../../components/SignUpTwoScreenComponents/Header';
import TextInputFeild from '../../components/SignUpTwoScreenComponents/TextInputFeild';
import SelectFeild from '../../components/SignUpTwoScreenComponents/SelectFeild';
import BottomSheet from '../../components/SignUpTwoScreenComponents/BottomSheet';
import { saveUserData } from '../../utils/Authentication/saveUserData';

const SignuptwoScreen = ({ navigation }) => {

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

  const [userName, setUserName] = useState('');
  const [currentVal, setCurrentVal] = useState('');
  const [grade, setGrade] = useState('Select your grade');
  const [level, setLevel] = useState('Select your level');
  const [gender, setGender] = useState('Select your gender');
  const [examPrep, setExamPrep] = useState('Select exam');
  const [department, setDepartment] = useState('Select your department');
  const [Institution, setInstitution] = useState('Select your institution');
  const [course, setCourse] = useState('Select your course');
  const [isSheetVisible, setIsSheetVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const gradeClicked = () => { openSheet(); setCurrentVal("grade"); }
  
  const levelClicked = () => {
    if (grade == "Select your grade") {
      ToastAndroid.show("Please select your grade", ToastAndroid.SHORT);
    } else {
      if (grade === "Higher Institution") setCurrentVal("level1");
      else if (grade === "Senior Secondary") setCurrentVal("level2");
      else if (grade === "Junior Secondary") setCurrentVal("level3");
      else if (grade === "Primary") setCurrentVal("level4");
      openSheet();
    }
  }
  const departmentClicked = () => { openSheet(); setCurrentVal("department"); }
  const examprepClicked = () => { openSheet(); setCurrentVal("exampreparation"); }
  const institutionClicked = () => { openSheet(); setCurrentVal("institution"); }
  const courseClicked = () => { openSheet(); setCurrentVal("course"); }
  const genderClicked = () => { openSheet(); setCurrentVal("gender"); }

  const openSheet = () => {
    setIsSheetVisible(true);
  };

  const closeSheet = () => {
    setIsSheetVisible(false);
  };

//

  return (
    <SafeAreaView style={styles.main}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle="dark-content" />
      
      <Header/>
      <TextInputFeild userName={userName} setUserName={setUserName} />
      <SelectFeild
        gradeClicked={gradeClicked}
        levelClicked={levelClicked}
        departmentClicked={departmentClicked}
        examprepClicked={examprepClicked}
        institutionClicked={institutionClicked}
        courseClicked={courseClicked}
        genderClicked={genderClicked}
        grade={grade}
        level={level}
        department={department}
        examPrep={examPrep}
        Institution={Institution}
        course={course}
        gender={gender}
      />

      {loading?
      <View style={styles.buttonContainer}>
        <View style={styles.button1}>
          <ImageBackground 
          style={styles.buttonBackground}
          source={require('../../images/proceed-button2.jpg')}
          resizeMode="cover"
          >
            <ActivityIndicator size="small" color="#fff" />
          </ImageBackground>
        </View>
      </View>

      :

      <View style={styles.buttonContainer}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={() => {
          Keyboard.dismiss();
          saveUserData({
            userName,
            grade,
            level,
            department,
            Institution,
            course,
            examPrep,
            gender,
            navigation,
            setLoading,
          });
        }}
      >

          <Animated.View style={[styles.button1, { transform: [{ scale: scaleAnim }] }]}>
            <ImageBackground 
              style={styles.buttonBackground} 
              source={require('../../images/proceed-button.jpg')}
              resizeMode="cover"
            />
          </Animated.View>
        </Pressable>
      </View>
      }


      <BottomSheet
        isVisible={isSheetVisible}
        closeSheet={closeSheet}
        currentVal={currentVal}
        setGrade={setGrade}
        setLevel={setLevel}
        setDepartment={setDepartment}
        setExamPrep={setExamPrep}
        setInstitution={setInstitution}
        setCourse={setCourse}
        setGender={setGender}
        setCurrentVal={setCurrentVal}
      />
    </SafeAreaView>
  );
};

export default SignuptwoScreen;
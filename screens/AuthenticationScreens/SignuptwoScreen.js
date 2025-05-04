import { Text, View, StatusBar, Pressable, Image, TextInput, ToastAndroid, Animated, ImageBackground, TouchableOpacity, PanResponder } from 'react-native';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors';
import styles from '../../styles/OtherScreenStyles/SignupTwoStyle';
import changeNavigationBarColor from 'react-native-navigation-bar-color';

const SignuptwoScreen = ({ navigation }) => {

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

  const [userName, setUserName] = useState('');
  const [currentVal, setCurrentVal] = useState('');
  const [grade, setGrade] = useState('Select your grade');
  const [level, setLevel] = useState('Select your level');
  const [gender, setGender] = useState('Select your gender');
  const [examPrep, setExamPrep] = useState('Select exam');
  const [departmet, setDepartment] = useState('Select your department');
  const [Institution, setInstitution] = useState('Select your institution');
  const [course, setCourse] = useState('Select your course');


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

  const handleNextScreen = () => {
    if (userName.trim() === '') {
      ToastAndroid.show('Please enter a username to continue.', ToastAndroid.SHORT);
    } else if (grade == 'Select your grade') {
      ToastAndroid.show('Please select your grade to continue.', ToastAndroid.SHORT);
    } else if (level == 'Select your level' && currentVal !== 'exampreparation') {
      ToastAndroid.show('Please select your level to continue.', ToastAndroid.SHORT);
    } else if (grade=='Senior Secondary' && departmet=="Select your department") {
      ToastAndroid.show('Please select your department to continue.', ToastAndroid.SHORT);
    } else if (grade=='Higher Institution' && Institution=="Select your institution") {
      ToastAndroid.show('Please select your institution to continue.', ToastAndroid.SHORT);
    } else if (grade=='Higher Institution' && course=="Select your course") {
      ToastAndroid.show('Please select your course to continue.', ToastAndroid.SHORT);
    } else if (grade=='Exam Preparation' && examPrep=="Select exam") {
      ToastAndroid.show('Please select your the exam you are preparing for.', ToastAndroid.SHORT);
    } else if (gender == 'Select your gender') {
      ToastAndroid.show('Please select your gender to continue.', ToastAndroid.SHORT);
    } else {
      navigation.replace("HomeScreen", {username: userName });
    }
  };

  //THIS IS FOR THE BOTTOM SHEET MENU

  const [isVisible, setIsVisible] = useState(false);
    const translateY = useRef(new Animated.Value(300)).current;
  
    // PanResponder for dragging anywhere on the bottom sheet
    const panResponder = useRef(
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderMove: (_, gesture) => {
          const newY = Math.max(0, gesture.dy); // Prevent moving upwards
          translateY.setValue(newY);
        },
        onPanResponderRelease: (_, gesture) => {
          if (gesture.dy > 100) {
            closeSheet();
          } else {
            openSheet();
          }
        },
      })
    ).current;
  
    // Open Sheet Animation
    const openSheet = () => {
      setIsVisible(true);
      Animated.spring(translateY, {
        toValue: 0,
        damping: 15,
        stiffness: 100,
        useNativeDriver: true,
      }).start();
    };
  
    // Close Sheet Animation
    const closeSheet = () => {
      Animated.timing(translateY, {
        toValue: 500,
        duration: 200, // Instant close, no fade effect
        useNativeDriver: true,
      }).start(() => setIsVisible(false));
    };


    //END OF BOTTOM SHEET MENU

  return (
    <View style={styles.main}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.headerText}>One Last Step!</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={userName}
          onChangeText={setUserName}
          maxLength={8}
          placeholder="Enter your nickname"
          placeholderTextColor={Colors.fontsecondary}
        />
      </View>

      <Pressable onPress={()=> {openSheet(); setCurrentVal("grade");}} style={styles.selectContainer}>
        <View>
          <Text style={styles.txt}>{grade}</Text>
        </View>
        <View>
          <Image style={styles.icon} source={require('../../images/down-chevron.png')}/>
        </View>
      </Pressable>

      {(grade!=="Exam Preparation" && grade!=="Select your grade") && (
        <>
        <Pressable onPress={()=> {
          if (grade == "Select your grade") {
            ToastAndroid.show("Please select your grade", ToastAndroid.SHORT);
          } else {
            if (grade === "Higher Institution") setCurrentVal("level1");
            else if (grade === "Senior Secondary") setCurrentVal("level2");
            else if (grade === "Junior Secondary") setCurrentVal("level3");
            else if (grade === "Primary") setCurrentVal("level4");
            openSheet();
          }
        }} style={styles.selectContainer}>
          <View>
            <Text style={styles.txt}>{level}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../images/down-chevron.png')}/>
          </View>
        </Pressable>
        </>
      )}

      {grade=='Senior Secondary' && (
        <>
        <Pressable onPress={()=> {openSheet(); setCurrentVal("department");}} style={styles.selectContainer}>
          <View>
            <Text style={styles.txt}>{departmet}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../images/down-chevron.png')}/>
          </View>
        </Pressable>
        </>
      )}

      {grade=='Exam Preparation' && (
        <>
        <Pressable onPress={()=> {openSheet(); setCurrentVal("exampreparation");}} style={styles.selectContainer}>
          <View>
            <Text style={styles.txt}>{examPrep}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../images/down-chevron.png')}/>
          </View>
        </Pressable>
        </>
      )}

      {grade=='Higher Institution' && (
        <>
        <Pressable onPress={()=> {openSheet(); setCurrentVal("institution");}} style={styles.selectContainer}>
          <View>
            <Text style={styles.txt}>{Institution}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../images/down-chevron.png')}/>
          </View>
        </Pressable>

        <Pressable onPress={()=> {openSheet(); setCurrentVal("course");}} style={styles.selectContainer}>
          <View>
            <Text style={styles.txt}>{course}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../images/down-chevron.png')}/>
          </View>
        </Pressable>
        </>
      )}

      <Pressable onPress={()=> {openSheet(); setCurrentVal("gender");}} style={styles.selectContainer}>
        <View>
          <Text style={styles.txt}>{gender}</Text>
        </View>
        <View>
          <Image style={styles.icon} source={require('../../images/down-chevron.png')}/>
        </View>
      </Pressable>


      <View style={styles.buttonContainer}>
        <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={handleNextScreen}>
          <Animated.View style={[styles.button1, { transform: [{ scale: scaleAnim }] }]}>
            <ImageBackground 
              style={styles.buttonBackground} 
              source={require('../../images/proceed-button.jpg')}
              resizeMode="cover"
            />
          </Animated.View>
        </Pressable>
      </View>

      {/*THIS IS THE UI INTERFACE FOR THE BOTTOM SHEET*/}

       {/* Bottom Sheet Overlay */}
            {isVisible && (
              <Pressable style={styles.overlay} onPress={closeSheet}>
                <Animated.View
                  {...panResponder.panHandlers} // Now the whole sheet is draggable
                  style={[styles.bottomSheet, { transform: [{ translateY }] }]}
                >
                  {/* Drag Handle */}
                  <View style={styles.dragHandle} />
      
                  {/* Options */}
                  
                  {currentVal == "gender" && (
                    <>
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setGender("Male");}}>
                        <Text style={styles.optionText}>Male</Text>
                      </TouchableOpacity>
      
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setGender("Female");}}>
                        <Text style={styles.optionText}>Female</Text>
                      </TouchableOpacity>
                    </>
                  )}

                  {currentVal == "exampreparation" && (
                    <>
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setExamPrep("UTME");}}>
                        <Text style={styles.optionText}>UTME</Text>
                      </TouchableOpacity>
      
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setExamPrep("Post-UTME");}}>
                        <Text style={styles.optionText}>Post-UTME</Text>
                      </TouchableOpacity>
                    </>
                  )}

                  {currentVal == "level1" && (
                    <>
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("100 L");}}>
                        <Text style={styles.optionText}>100 L</Text>
                      </TouchableOpacity>
      
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("200 L");}}>
                        <Text style={styles.optionText}>200 L</Text>
                      </TouchableOpacity>

                    </>
                  )}

                  {currentVal == "level2" && (
                    <>
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("SS1");}}>
                        <Text style={styles.optionText}>SS 1</Text>
                      </TouchableOpacity>
      
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("SS 2");}}>
                        <Text style={styles.optionText}>SS 2</Text>
                      </TouchableOpacity>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("SS 3");}}>
                        <Text style={styles.optionText}>SS 3</Text>
                      </TouchableOpacity>

                    </>
                  )}

                  {currentVal == "level3" && (
                    <>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("JSS 1");}}>
                        <Text style={styles.optionText}>JSS 1</Text>
                      </TouchableOpacity>
      
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("JSS 2");}}>
                        <Text style={styles.optionText}>JSS 2</Text>
                      </TouchableOpacity>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("JSS 3");}}>
                        <Text style={styles.optionText}>JSS 3</Text>
                      </TouchableOpacity>

                    </>
                  )}

                  {currentVal == "level4" && (
                    <>
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("Basic 1");}}>
                        <Text style={styles.optionText}>Basic 1</Text>
                      </TouchableOpacity>
      
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("Basic 2");}}>
                        <Text style={styles.optionText}>Basic 2</Text>
                      </TouchableOpacity>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("Basic 3");}}>
                        <Text style={styles.optionText}>Basic 3</Text>
                      </TouchableOpacity>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("Basic 4");}}>
                        <Text style={styles.optionText}>Basic 4</Text>
                      </TouchableOpacity>
      
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("Basic 5");}}>
                        <Text style={styles.optionText}>Basic 5</Text>
                      </TouchableOpacity>

                    </>
                  )}

                  {currentVal == "institution" && (
                    <>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setInstitution("Lagos State University - LASU");}}>
                        <Text style={styles.optionText}>Lagos State University - LASU</Text>
                      </TouchableOpacity>
      
                    </>
                  )}

                  {currentVal == "course" && (
                    <>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setCourse("Computer Science");}}>
                        <Text style={styles.optionText}>Computer Science</Text>
                      </TouchableOpacity>
      
                    </>
                  )}

                  {currentVal == "department" && (
                    <>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setDepartment("Science");}}>
                        <Text style={styles.optionText}>Science</Text>
                      </TouchableOpacity>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setDepartment("Arts");}}>
                        <Text style={styles.optionText}>Arts</Text>
                      </TouchableOpacity>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setDepartment("Commercial");}}>
                        <Text style={styles.optionText}>Commercial</Text>
                      </TouchableOpacity>
      
                    </>
                  )}


                  {currentVal == "grade" && (
                    <>
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setTimeout(()=>{setCurrentVal("level1"); setExamPrep("Select exam"); setDepartment("Select your department"); setLevel("Select your level"); setGrade("Higher Institution"); setInstitution("Select your institution"); setCourse("Select your course");},300)}}>
                        <Text style={styles.optionText}>Higher Institution</Text>
                      </TouchableOpacity>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setTimeout(()=>{setCurrentVal("exampreparation"); setExamPrep("Select exam"); setDepartment("Select your department"); setLevel("Select your level"); setGrade("Exam Preparation"); setInstitution("Select your institution"); setCourse("Select your course");},300)}}>
                        <Text style={styles.optionText}>Exam Preparation</Text>
                      </TouchableOpacity>
      
                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setTimeout(()=>{setCurrentVal("level2"); setExamPrep("Select exam"); setDepartment("Select your department"); setLevel("Select your level"); setGrade("Senior Secondary"); setInstitution("Select your institution"); setCourse("Select your course");},300)}}>
                        <Text style={styles.optionText}>Senior Secondary</Text>
                      </TouchableOpacity>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setTimeout(()=>{setCurrentVal("level3"); setExamPrep("Select exam"); setDepartment("Select your department"); setLevel("Select your level"); setGrade("Junior Secondary"); setInstitution("Select your institution"); setCourse("Select your course");},300)}}>
                        <Text style={styles.optionText}>Junior Secondary</Text>
                      </TouchableOpacity>

                      <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setTimeout(()=>{setCurrentVal("level4"); setExamPrep("Select exam"); setDepartment("Select your department"); setLevel("Select your level"); setGrade("Primary"); setInstitution("Select your institution"); setCourse("Select your course");},300)}}>
                        <Text style={styles.optionText}>Primary</Text>
                      </TouchableOpacity>
                    </>
                  )}

                </Animated.View>
              </Pressable>
            )}
    </View>
  );
};

export default SignuptwoScreen;
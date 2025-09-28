import { StyleSheet, Text, View, Pressable, Keyboard, Image } from 'react-native'
import React from 'react'
import Fonts from '../../../../themes/font'
import Colors from '../../../../themes/colors'
import { widthPercentageToDP as wp, heightPercentageToDP as hp,} from 'react-native-responsive-screen'

const SelectFeild = ({ grade, level, department, examPrep, Institution, course, gender, gradeClicked, levelClicked, departmentClicked, examprepClicked, institutionClicked, courseClicked, genderClicked }) => {
  return (
    <View>
      <Pressable onPress={()=> {Keyboard.dismiss(); gradeClicked();}} style={styles.selectContainer} >
        <View>
          <Text style={grade == 'Select your grade'? styles.txt : styles.txt2}>{grade}</Text>
        </View>
        <View>
          <Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')}/>
        </View>
      </Pressable>

      {(grade!=="Exam Preparation" && grade!=="Select your grade") && (
        <>
        <Pressable onPress={()=> {Keyboard.dismiss(); levelClicked();}} style={styles.selectContainer}>
          <View>
            <Text style={level == 'Select your level'? styles.txt : styles.txt2}>{level}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')}/>
          </View>
        </Pressable>
        </>
      )}

      {grade=='Senior Secondary' && (
        <>
        <Pressable onPress={()=> {Keyboard.dismiss(); departmentClicked();}} style={styles.selectContainer}>
          <View>
            <Text style={department == 'Select your department'? styles.txt : styles.txt2}>{department}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')}/>
          </View>
        </Pressable>
        </>
      )}

      {grade=='Exam Preparation' && (
        <>
        <Pressable onPress={()=> {Keyboard.dismiss(); examprepClicked();}} style={styles.selectContainer}>
          <View>
            <Text style={examPrep == 'Select exam'? styles.txt : styles.txt2}>{examPrep}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')}/>
          </View>
        </Pressable>
        </>
      )}

      {grade=='Higher Institution' && (
        <>
        <Pressable onPress={()=> {Keyboard.dismiss(); institutionClicked();}} style={styles.selectContainer}>
          <View>
            <Text style={Institution == 'Select your institution'? styles.txt : styles.txt2}>{Institution}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')}/>
          </View>
        </Pressable>

        <Pressable onPress={()=> {Keyboard.dismiss(); courseClicked();}} style={styles.selectContainer}>
          <View>
            <Text style={course == 'Select your course'? styles.txt : styles.txt2}>{course}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')}/>
          </View>
        </Pressable>
        </>
      )}

      <Pressable onPress={()=> {Keyboard.dismiss(); genderClicked();}} style={styles.selectContainer}>
        <View>
          <Text style={gender == 'Select your gender'? styles.txt : styles.txt2}>{gender}</Text>
        </View>
        <View>
          <Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')}/>
        </View>
      </Pressable>
    </View>
  )
}

export default SelectFeild

const styles = StyleSheet.create({
  icon: {
    width: wp('6.5%'),
    height: hp('6.5%'),
    tintColor: Colors.fontsecondary,
    resizeMode: 'contain',
  },
  selectContainer: {
    backgroundColor: Colors.bgsecondary,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    width: wp('85%'),
    height: hp('7.5%'),
    borderRadius: 40,
    paddingHorizontal: 15,
    borderWidth: 1,
    marginBottom: hp('3.5%'),
    justifyContent: 'space-between',
  },
  txt: {
    fontFamily: Fonts.secondary,
    fontSize: wp('4.5%'),
    color: Colors.fontsecondary,
  },
  txt2: {
    fontFamily: Fonts.secondary,
    fontSize: wp('4.5%'),
    color: Colors.fontprimary,
  },
})
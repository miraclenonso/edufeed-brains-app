import { StyleSheet, Text, View, Pressable, Image } from 'react-native'
import React from 'react'
import Fonts from '../../themes/font'
import Colors from '../../themes/colors'
import { widthPercentageToDP as wp, heightPercentageToDP as hp,} from 'react-native-responsive-screen'

const SelectFeild = ({ grade, level, department, examPrep, Institution, course, gender, gradeClicked, levelClicked, departmentClicked, examprepClicked, institutionClicked, courseClicked, genderClicked }) => {
  return (
    <View>
      <Pressable onPress={gradeClicked} style={styles.selectContainer} >
        <View>
          <Text style={styles.txt}>{grade}</Text>
        </View>
        <View>
          <Image style={styles.icon} source={require('../../images/down-chevron.png')}/>
        </View>
      </Pressable>

      {(grade!=="Exam Preparation" && grade!=="Select your grade") && (
        <>
        <Pressable onPress={levelClicked} style={styles.selectContainer}>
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
        <Pressable onPress={departmentClicked} style={styles.selectContainer}>
          <View>
            <Text style={styles.txt}>{department}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../images/down-chevron.png')}/>
          </View>
        </Pressable>
        </>
      )}

      {grade=='Exam Preparation' && (
        <>
        <Pressable onPress={examprepClicked} style={styles.selectContainer}>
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
        <Pressable onPress={institutionClicked} style={styles.selectContainer}>
          <View>
            <Text style={styles.txt}>{Institution}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../images/down-chevron.png')}/>
          </View>
        </Pressable>

        <Pressable onPress={courseClicked} style={styles.selectContainer}>
          <View>
            <Text style={styles.txt}>{course}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../images/down-chevron.png')}/>
          </View>
        </Pressable>
        </>
      )}

      <Pressable onPress={genderClicked} style={styles.selectContainer}>
        <View>
          <Text style={styles.txt}>{gender}</Text>
        </View>
        <View>
          <Image style={styles.icon} source={require('../../images/down-chevron.png')}/>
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
})
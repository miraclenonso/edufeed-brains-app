import { StyleSheet, Text, View, Pressable, TouchableOpacity } from 'react-native'
import React from 'react'
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import FastImage from '@d11/react-native-fast-image';

const semesterCourses = {
  "1st Sem": [
    { code: "MATH 101", imageUrl: "https://iili.io/JZMgob9.jpg" },
    { code: "GNS 101", imageUrl: "https://i.ibb.co/7d29RfcB/JZWo8Ft.jpg" },
    { code: "BIO 101", imageUrl: "https://iili.io/JZMmAjj.jpg" },
    { code: "CHEM 101", imageUrl: "https://iili.io/JZVJBdN.jpg" },
    { code: "PHY 101", imageUrl: "https://iili.io/JZVc4v2.jpg" },
    { code: "CSC 101", imageUrl: "https://i.ibb.co/3554xCRf/3YpE6Gt.jpg" },
    { code: "CSC 131", imageUrl: "https://iili.io/3YpE4nl.jpg" },
    { code: "MATH 161", imageUrl: "https://i.ibb.co/sv8nqts6/3YmpY91.jpg" }
  ],
  "2nd Sem": [
    { code: "MATH 201", imageUrl: "https://iili.io/JZMgob9.jpg" },
    { code: "ENT 211", imageUrl: "https://i.ibb.co/7d29RfcB/JZWo8Ft.jpg" },
    { code: "CSC 217", imageUrl: "https://iili.io/JZMmAjj.jpg" },
    { code: "CSC 213", imageUrl: "https://iili.io/JZVJBdN.jpg" },
    { code: "CSC 205", imageUrl: "https://iili.io/JZVc4v2.jpg" },
    { code: "CSC 207", imageUrl: "https://i.ibb.co/3554xCRf/3YpE6Gt.jpg" },
    { code: "CSC 221", imageUrl: "https://iili.io/3YpE4nl.jpg" },
    { code: "IFT 219", imageUrl: "https://i.ibb.co/sv8nqts6/3YmpY91.jpg" }
  ]
};

const SubjHI = ({ selectedSemester }) => {
  const renderCourseRow = (startIndex, endIndex, courses) => {
    return (
      <View style={styles.allSubjUI}>
        {courses.slice(startIndex, endIndex).map((course) => (
          <Pressable 
            key={course.code}
            onPress={() => {
              // Add navigation logic here if needed
            }} 
            style={styles.perSubjUI}
          >
            <View>
              <FastImage 
                style={styles.subIcon} 
                source={{ uri: course.imageUrl, priority: FastImage.priority.high }} 
              />
            </View>
            <View>
              <Text style={styles.subTXT}>{course.code}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    );
  };

  const renderSemesterCourses = () => {
    const courses = semesterCourses[selectedSemester] || [];
    
    return (
      <>
        {renderCourseRow(0, 4, courses)}
        {courses.length > 4 && (
          <View style={styles.secondRow}>
            {renderCourseRow(4, 8, courses)}
          </View>
        )}
      </>
    );
  };

  return (
    <View style={styles.mainUI}>
      <View>
        <Text style={styles.subjectTxt}>Courses</Text>
      </View>

      {selectedSemester && renderSemesterCourses()}
    </View>
  )
}

export default SubjHI;

const styles = StyleSheet.create({
    mainUI: {
        marginTop: hp("3%"),
        flex: 1,
        marginHorizontal: -wp("3%"),
    },
    subjectTxt: {
        color: Colors.fontprimary,
        fontFamily: Fonts.primary,
        fontSize: wp("3.5%"),
        marginLeft: wp("4%"),
    },
    subIcon: {
        height: wp("15.5%"),
        width: wp("15.5%"),
        borderRadius: 40,
        resizeMode: 'cover',
    },
    allSubjUI: {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: wp("3%"),
    },
    perSubjUI: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: "25%",
    },
    subTXT: {
        color: Colors.fontsecondary,
        fontFamily: Fonts.secondary,
        fontSize: wp("3%"),
    },
    secondRow: {
        marginTop: wp("2%"),
    },
    seemoreUI: {
        marginTop: wp("4%"),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    mainseemoreUI: {
        backgroundColor: Colors.fontprimary,
        paddingHorizontal: wp("5.5%"),
        paddingVertical: wp("1.5%"),
        borderRadius: 30,
    },
    txtseemoreUI: {
        color: Colors.bgprimary,
        fontFamily: Fonts.secondary,
    }
});
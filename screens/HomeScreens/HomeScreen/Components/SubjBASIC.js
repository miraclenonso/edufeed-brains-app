import { StyleSheet, Text, View, Pressable, TouchableOpacity } from 'react-native'
import React from 'react'
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import FastImage from '@d11/react-native-fast-image';

const subjects = [
  {
    name: 'Mathematics',
    imageUrl: 'https://iili.io/JZMgob9.jpg'
  },
  {
    name: 'English',
    imageUrl: 'https://iili.io/JZMQ9M7.jpg'
  },
  {
    name: 'Quantitative',
    imageUrl: 'https://iili.io/JZOfiLx.jpg'
  },
  {
    name: 'Verbal',
    imageUrl: 'https://iili.io/JZNpSti.jpg'
  },
  // Uncomment and add more subjects if needed
  /*
  {
    name: 'Physics',
    imageUrl: 'https://iili.io/JZVc4v2.jpg'
  },
  {
    name: 'Economics',
    imageUrl: 'https://iili.io/JZVKLLF.jpg'
  },
  {
    name: 'Government',
    imageUrl: 'https://iili.io/JZVw6yg.jpg'
  },
  {
    name: 'Account',
    imageUrl: 'https://iili.io/JZVGJUJ.jpg'
  }
  */
];

const SubjBASIC = ({navigation}) => {
  const renderSubjectRow = (startIndex, endIndex) => {
    return (
      <View style={styles.allSubjUI}>
        {subjects.slice(startIndex, endIndex).map((subject, index) => (
          <Pressable 
            key={subject.name}
            onPress={() => {
              // Add navigation logic here if needed
              // navigation.navigate("SubjectScreen", { subjectName: subject.name })
            }} 
            style={styles.perSubjUI}
          >
            <View>
              <FastImage 
                style={styles.subIcon} 
                source={{uri: subject.imageUrl}}
                resizeMode={FastImage.resizeMode.cover}
              />
            </View>
            <View>
              <Text style={styles.subTXT}>{subject.name}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.mainUI}>
      <View>
        <Text style={styles.subjectTxt}>Subjects</Text>
      </View>

      {renderSubjectRow(0, 4)}
      
      {/* Uncomment if you want to show more subjects */}
      {/*
      <View style={styles.secondRow}>
        {renderSubjectRow(4, 8)}
      </View>

      <View style={styles.seemoreUI}>
        <TouchableOpacity 
          onPress={() => navigation.navigate("AllSubjects")} 
          style={styles.mainseemoreUI}
        >
          <Text style={styles.txtseemoreUI}>See All</Text>
        </TouchableOpacity>
      </View>
      */}
    </View>
  )
}

export default SubjBASIC;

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
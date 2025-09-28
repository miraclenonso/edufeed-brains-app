import { StyleSheet, Text, View, Pressable, TouchableOpacity } from 'react-native'
import React from 'react'
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import FastImage from '@d11/react-native-fast-image';

const subjects = [
  {
    name: 'Mathematics',
    imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/MATH.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL01BVEguanBnIiwiaWF0IjoxNzU0OTE3MTUzLCJleHAiOjE3NTIyOTE3MTUzfQ.O8hjb_GvHaVUOAks3BiolDiWL-onJY9A4hy6d_Yjxj8'
  },
  {
    name: 'English',
    imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ENGLISH.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0VOR0xJU0guanBnIiwiaWF0IjoxNzU0OTE3NDIxLCJleHAiOjgwNjIxMTc0MjF9.5NatOM2EZY_iJEEi4QOVAKu0Pl3PWK16WKw27TZCp4E'
  },
  {
    name: 'Biology',
    imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/BIOLOGY.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0JJT0xPR1kuanBnIiwiaWF0IjoxNzU0OTE3NjEwLCJleHAiOjgwNjIxMTc2MTB9.cr_NkjKFCA0o-5YhoqS78ea9Tw60wvUpT_GgQJgoBpc'
  },
  {
    name: 'Chemistry',
    imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/CHEMISTRY.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NIRU1JU1RSWS5qcGciLCJpYXQiOjE3NTQ5MTc3NTIsImV4cCI6ODA2MjExNzc1Mn0.e7t42L_epE3NBJ5j8NxJr0KVLuNnhwBKtSisWZwr2Yg'
  },
  {
    name: 'Physics',
    imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/PHYSICS.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL1BIWVNJQ1MuanBnIiwiaWF0IjoxNzU0OTE3OTIzLCJleHAiOjgwNjIxMTc5MjN9.AjUx9qWo_jYTH3W7QtgW33hhFGOdPGB832_X76Nvqr0'
  },
  {
    name: 'Economics',
    imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ECONOMICS.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0VDT05PTUlDUy5qcGciLCJpYXQiOjE3NTQ5MTgwNjYsImV4cCI6ODA2MjExODA2Nn0.cjJJ8vQxwpwvBSE2BobiYR1g9GQcVYSYdLZ7bju1gro'
  },
  {
    name: 'Government',
    imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/GOVERNMENT.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0dPVkVSTk1FTlQuanBnIiwiaWF0IjoxNzU0OTE4MjMyLCJleHAiOjgwNjIxMTgyMzJ9.7hU25XaQ2GxB_OiHP5z5c3DM4Qfgh2jZIrZlsTyxjyA'
  },
  {
    name: 'Accounting',
    imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ACCOUNT.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0FDQ09VTlQuanBnIiwiaWF0IjoxNzU0OTE4Mzk5LCJleHAiOjgwNjIxMTgzOTl9.GYpyMh7W6C-TBlZq6KZO81EGpaCMn900Zh5PRz6fOpg'
  }
];

const SubjUTME = ({navigation}) => {
  const renderSubjectRow = (startIndex, endIndex) => {
    return (
      <View style={styles.allSubjUI}>
        {subjects.slice(startIndex, endIndex).map((subject, index) => (
          <Pressable 
            key={subject.name}
            onPress={() => navigation.replace("ViewAllEachScreen", {
              Subject: subject.name,
              imgUrl: subject.imageUrl
            })} 
            style={styles.perSubjUI}
          >
            <View>
              <FastImage 
                style={styles.subIcon} 
                source={{uri: subject.imageUrl, priority: FastImage.priority.normal}} 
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
      <View style={styles.secondRow}>
        {renderSubjectRow(4, 8)}
      </View>

      <View style={styles.seemoreUI}>
        <TouchableOpacity onPress={()=> {navigation.replace("ViewAllScreen")}} style={styles.mainseemoreUI}>
          <Text style={styles.txtseemoreUI}>See All</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}                                                       

export default SubjUTME;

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
        marginTop: wp("2%"),  // Adds space above the second row of subjects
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
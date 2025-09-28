import { StyleSheet, Text, View, Pressable } from 'react-native'
import React from 'react'
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import FastImage from '@d11/react-native-fast-image';

const subjects = [
  // First row
  { name: 'Mathematics', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/MATH.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL01BVEguanBnIiwiaWF0IjoxNzU0OTE3MTUzLCJleHAiOjE3NTIyOTE3MTUzfQ.O8hjb_GvHaVUOAks3BiolDiWL-onJY9A4hy6d_Yjxj8' },
  { name: 'English', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ENGLISH.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0VOR0xJU0guanBnIiwiaWF0IjoxNzU0OTE3NDIxLCJleHAiOjgwNjIxMTc0MjF9.5NatOM2EZY_iJEEi4QOVAKu0Pl3PWK16WKw27TZCp4E' },
  { name: 'Biology', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/BIOLOGY.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0JJT0xPR1kuanBnIiwiaWF0IjoxNzU0OTE3NjEwLCJleHAiOjgwNjIxMTc2MTB9.cr_NkjKFCA0o-5YhoqS78ea9Tw60wvUpT_GgQJgoBpc' },
  { name: 'Chemistry', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/CHEMISTRY.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NIRU1JU1RSWS5qcGciLCJpYXQiOjE3NTQ5MTc3NTIsImV4cCI6ODA2MjExNzc1Mn0.e7t42L_epE3NBJ5j8NxJr0KVLuNnhwBKtSisWZwr2Yg' },
  
  // Second row
  { name: 'Physics', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/PHYSICS.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL1BIWVNJQ1MuanBnIiwiaWF0IjoxNzU0OTE3OTIzLCJleHAiOjgwNjIxMTc5MjN9.AjUx9qWo_jYTH3W7QtgW33hhFGOdPGB832_X76Nvqr0' },
  { name: 'Economics', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ECONOMICS.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0VDT05PTUlDUy5qcGciLCJpYXQiOjE3NTQ5MTgwNjYsImV4cCI6ODA2MjExODA2Nn0.cjJJ8vQxwpwvBSE2BobiYR1g9GQcVYSYdLZ7bju1gro' },
  { name: 'Government', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/GOVERNMENT.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0dPVkVSTk1FTlQuanBnIiwiaWF0IjoxNzU0OTE4MjMyLCJleHAiOjgwNjIxMTgyMzJ9.7hU25XaQ2GxB_OiHP5z5c3DM4Qfgh2jZIrZlsTyxjyA' },
  { name: 'Accounting', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ACCOUNT.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0FDQ09VTlQuanBnIiwiaWF0IjoxNzU0OTE4Mzk5LCJleHAiOjgwNjIxMTgzOTl9.GYpyMh7W6C-TBlZq6KZO81EGpaCMn900Zh5PRz6fOpg' },
  
  // Third row
  { name: 'Commerce', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/COMMERCE.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NPTU1FUkNFLnBuZyIsImlhdCI6MTc1NDkxODU4MCwiZXhwIjo4MDYyMTE4NTgwfQ.9lMXmQoXxH3ldGPDisCn8PMSziEuJjgA1uNowFRjCbY' },
  { name: 'Lit in Eng', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/LITINENG.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0xJVElORU5HLnBuZyIsImlhdCI6MTc1NDkxODk5MiwiZXhwIjo4MDYyMTE4OTkyfQ.O6DX3ftvec6ebV7aY9UBsitKSelAcw_7_f2fwLQRgr0' },
  { name: 'Geography', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/GEOGRAPHY.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0dFT0dSQVBIWS5wbmciLCJpYXQiOjE3NTQ5MTkxNDUsImV4cCI6ODA2MjExOTE0NX0.bYJCf_6srpmcKatBAJtvtmJ45325TWhjhpGzJadvUKU' },
  { name: 'Agric Science', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/AGRICSCIENCE.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LEdufeedBrains/screens/HomeScreens/ViewAllScreen/Components/SubjUTME.jsWljb25zL0FHUklDU0NJRU5DRS5wbmciLCJpYXQiOjE3NTQ5MTkyODAsImV4cCI6ODA2MjExOTI4MH0.5uw6lkMckY51Fv2LeJTIc060UE5ILjJm-8vSI3K_j98' },
  
  // Fourth row
  { name: 'CRS', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/CRS.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NSUy5wbmciLCJpYXQiOjE3NTQ5MTk0MzAsImV4cCI6ODA2MjExOTQzMH0.aGqjUJZCYXQ0NjbyRWQdrzq5vTl8mAsygx9Ycr5Tdf0' },
  { name: 'IRS', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/IRS.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0lSUy5wbmciLCJpYXQiOjE3NTQ5MTk3MTAsImV4cCI6ODA2MjExOTcxMH0.3hVH3T_7EzrgjGUDtXOlrc0Cev9mr99UCctm_19X87o' }
];

const SubjUTME = ({navigation}) => {
  const renderSubjectRows = () => {
    const rows = [];
    const itemsPerRow = 4;
    
    for (let i = 0; i < subjects.length; i += itemsPerRow) {
      const rowSubjects = subjects.slice(i, i + itemsPerRow);
      
      rows.push(
        <View 
          key={`row-${i}`} 
          style={[
            styles.allSubjUI, 
            i > 0 && styles.secondRow  // Add margin to all rows except the first
          ]}
        >
          {rowSubjects.map((subject, index) => (
            <Pressable 
              key={subject.name}
              style={styles.perSubjUI}
              onPress={() => navigation.navigate("ViewAllEachScreen", {
                Subject: subject.name,
                imgUrl: subject.imageUrl,
                fromViewAll: 'Yes'
              })} 
            >
              <View>
                <FastImage 
                  style={styles.subIcon} 
                  source={{uri: subject.imageUrl, priority: FastImage.priority.high}} 
                />
              </View>
              <View>
                <Text style={styles.subTXT}>{subject.name}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      );
    }
    
    return rows;
  };

  return (
    <View style={styles.mainUI}>
      {renderSubjectRows()}
    </View>
  )
}

export default SubjUTME;

const styles = StyleSheet.create({
    mainUI: {
        marginTop: hp("3%"),
        marginHorizontal: -wp("1%"),
        backgroundColor: Colors.bgsecondary,
        paddingVertical: 20,
        borderRadius: 10,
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
        marginTop: wp("5%"),
    },
})
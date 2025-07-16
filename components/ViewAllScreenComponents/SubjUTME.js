import { StyleSheet, Text, View, Pressable } from 'react-native'
import React from 'react'
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import FastImage from '@d11/react-native-fast-image';

const subjects = [
  // First row
  { name: 'Mathematics', imageUrl: 'https://iili.io/JZMgob9.jpg' },
  { name: 'English', imageUrl: 'https://iili.io/JZMQ9M7.jpg' },
  { name: 'Biology', imageUrl: 'https://iili.io/JZMmAjj.jpg' },
  { name: 'Chemistry', imageUrl: 'https://iili.io/JZVJBdN.jpg' },
  
  // Second row
  { name: 'Physics', imageUrl: 'https://iili.io/JZVc4v2.jpg' },
  { name: 'Economics', imageUrl: 'https://iili.io/JZVKLLF.jpg' },
  { name: 'Government', imageUrl: 'https://iili.io/JZVw6yg.jpg' },
  { name: 'Account', imageUrl: 'https://iili.io/JZVGJUJ.jpg' },
  
  // Third row
  { name: 'Commerce', imageUrl: 'https://i.ibb.co/4wzVkQRZ/20250603-150352-0000-1.png' },
  { name: 'Lit in Eng', imageUrl: 'https://i.ibb.co/Y4gcq54D/20250603-145949-0000-1.png' },
  { name: 'Geography', imageUrl: 'https://i.ibb.co/SDm0Gs5k/20250603-145503-0000-1.png' },
  { name: 'Agric Science', imageUrl: 'https://i.ibb.co/yDCQ432/20250603-151037-0000-1.png' },
  
  // Fourth row
  { name: 'CRS', imageUrl: 'https://i.ibb.co/zhhKjK3b/20250603-150729-0000-1.png' },
  { name: 'IRS', imageUrl: 'https://i.ibb.co/rKK4G6W0/20250603-151407-0000-1.png' }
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
                imgUrl: subject.imageUrl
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
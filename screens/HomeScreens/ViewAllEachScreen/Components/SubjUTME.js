import { StyleSheet, Text, View, Image, Pressable, Animated } from 'react-native';
import React, { useRef } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const SubjUTME = ({ navigation, subject }) => {
  const defaultItems = [
    {
      id: 'default-notes',
      title: 'Notes',
      actionText: 'Read Note',
      icon: require('../../../../assets/images/OtherIcons/notes-icon-2.png'),
      colors: ['#E97051', '#F28F6B'],
      type: 'note',
    },
    {
      id: 'default-flashcards',
      title: 'Flashcards',
      actionText: 'Take Flashcard',
      icon: require('../../../../assets/images/OtherIcons/flash-cards-icons.png'),
      colors: ['#5561F2', '#8891F7'],
      type: 'flashcard',
    },
    {
      id: 'default-exam-practice',
      title: 'Exam Practice',
      actionText: 'Start Practice',
      icon: require('../../../../assets/images/PracticeIcons/exampractice-icon-2.png'),
      colors: ['#FDA863', '#FFC085'],
      type: 'exam',
    },
    {
      id: 'default-syllabus',
      title: 'Syllabus',
      actionText: 'Check Syllabus',
      icon: require('../../../../assets/images/OtherIcons/syllabus_icon.png'),
      colors: ['#FF7E5F', '#FEB47B'],
      type: 'syllabus',
    },
  ];

  // Map of subjects and which items are available for each
  const subjectAvailableItems = {
    Mathematics: ['flashcard', 'exam', 'note', 'syllabus'], 
    English: ['note', 'flashcard', 'exam', 'syllabus'],
    Physics: ['flashcard', 'exam', 'syllabus', 'note'], 
    Chemistry: ['note', 'flashcard', 'exam', 'syllabus'],  
    Biology: ['flashcard', 'exam', 'syllabus'],
    Economics: ['syllabus', 'exam'],
    Government: ['syllabus', 'exam'],
    Accounting: ['syllabus'],
    Commerce: ['syllabus'],
    'Lit in Eng': ['syllabus'],
    Geography: ['syllabus'],
    'Agric Science': ['syllabus'],
    CRS: ['syllabus', 'exam'],
    IRS: ['syllabus'],
  };

  // Filter items based on the selected subject
  const availableTypes = subjectAvailableItems[subject] || [];
  const filteredItems = defaultItems.filter(item => availableTypes.includes(item.type));

  const Card = ({ item }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const opacityAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 0.98,
          useNativeDriver: true,
          speed: 30,
          bounciness: 2,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.9,
          duration: 100,
          useNativeDriver: true,
        })
      ]).start();
    };

    const handlePressOut = () => {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          speed: 20,
          bounciness: 8,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        })
      ]).start();
    };

    const handlePress = () => {
      if (item.type === 'flashcard') {
        navigation.navigate('FlashcardPreviewScreen', {
          Subject: subject == "English" ? "English Language" : subject,
        });
      } else if (item.type === 'note') {
        navigation.navigate('ViewNoteSubTopicsScreen', {
          Subject: subject,
        });
      } else if (item.type === 'syllabus') {
        navigation.navigate('ViewSyllabusScreen', {
          Subject: subject,
        });
      } else {
        navigation.navigate('PracticeScreen', {
          Subject: subject == "English" ? "English Language" : subject,
        });
      }
    };

    return (
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        style={styles.cardWrapper}
      >
        <Animated.View style={[
          styles.cardContainer,
          {
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
          }
        ]}>
          <LinearGradient
            colors={item.colors}
            style={styles.iconContainer}
          >
            <Image style={styles.icon} source={item.icon} />
          </LinearGradient>
          <View style={styles.textContainer}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.actionText}</Text>
          </View>
          <View style={styles.arrowContainer}>
            <Image style={styles.arrow} source={require("../../../../assets/images/OtherIcons/right-arrow.png")} />
          </View>
        </Animated.View>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      {filteredItems.map((item) => (
        <Card key={item.id} item={item} />
      ))}
    </View>
  );
};

export default SubjUTME;

const styles = StyleSheet.create({
  container: {
    paddingTop: wp('3%'),
    paddingHorizontal: wp('1%'),
    marginTop: wp("5%"),
  },
  cardWrapper: {
    marginBottom: wp('4%'),
  },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: wp('4%'),
    marginHorizontal: wp('1%'),
  },
  iconContainer: {
    height: wp('14%'),
    width: wp('14%'),
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: wp('7%'),
    height: wp('7%'),
    resizeMode: 'contain',
  },
  textContainer: {
    flex: 1,
    marginLeft: wp('4%'),
    marginRight: wp('2%'),
  },
  title: {
    fontSize: wp('4.5%'),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
  },
  subtitle: {
    fontSize: wp('3.8%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
    marginTop: wp('0.8%'),
    opacity: 0.7,
  },
  arrowContainer: {
    width: wp('8%'),
    height: wp('8%'),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#F5F5F7',
  },
  arrow: {
    tintColor: Colors.fontsecondary,
    height: wp('5%'),
    width: wp('5%'),
    resizeMode: 'contain',
  },
});

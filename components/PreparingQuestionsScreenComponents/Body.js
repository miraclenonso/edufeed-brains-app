import React, { useEffect, useState } from 'react';  
import { StyleSheet, Text, View, Image, ToastAndroid } from 'react-native';
import Fonts from '../../themes/font';
import Colors from '../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import LottieView from 'lottie-react-native';
import NetInfo from '@react-native-community/netinfo';
import fetchUTMEQuestions from '../../utils/ExamPractice/fetchUTMEQuestions'; // ✅
import fetchUTMEEnglishQuestions from '../../utils/ExamPractice/fetchUTMEEnglishQuestions';

const subjectIcons = [
  { name: 'Mathematics', imageUrl: 'https://iili.io/JZMgob9.jpg' },
  { name: 'English Language', imageUrl: 'https://iili.io/JZMQ9M7.jpg' },
  { name: 'Biology', imageUrl: 'https://iili.io/JZMmAjj.jpg' },
  { name: 'Chemistry', imageUrl: 'https://iili.io/JZVJBdN.jpg' },
  { name: 'Physics', imageUrl: 'https://iili.io/JZVc4v2.jpg' },
  { name: 'Economics', imageUrl: 'https://iili.io/JZVKLLF.jpg' },
  { name: 'Government', imageUrl: 'https://iili.io/JZVw6yg.jpg' },
  { name: 'Account', imageUrl: 'https://iili.io/JZVGJUJ.jpg' },
  { name: 'Commerce', imageUrl: 'https://i.ibb.co/4wzVkQRZ/20250603-150352-0000-1.png' },
  { name: 'Lit in Eng', imageUrl: 'https://i.ibb.co/Y4gcq54D/20250603-145949-0000-1.png' },
  { name: 'Geography', imageUrl: 'https://i.ibb.co/SDm0Gs5k/20250603-145503-0000-1.png' },
  { name: 'Agric Science', imageUrl: 'https://i.ibb.co/yDCQ432/20250603-151037-0000-1.png' },
  { name: 'CRS', imageUrl: 'https://i.ibb.co/zhhKjK3b/20250603-150729-0000-1.png' },
  { name: 'IRS', imageUrl: 'https://i.ibb.co/rKK4G6W0/20250603-151407-0000-1.png' }
];

const Body = ({ subject, navigation, mode, time, tableNames }) => {
  const [loadedSubjects, setLoadedSubjects] = useState([]);
  const [countdown, setCountdown] = useState(3);
  const [startCountdown, setStartCountdown] = useState(false);
  const [fetchedQuestions, setFetchedQuestions] = useState([]);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (!state.isConnected) {
        ToastAndroid.show('No Internet Connection', ToastAndroid.SHORT);
        setTimeout(() => {
          navigation.goBack();
        }, 1000);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchDataForSubjects = async () => {
      if (!Array.isArray(subject) || subject.length < 1) return;

      for (let i = 0; i < subject.length; i++) {
      const selected = subject[i];

      let questions;

      if (selected.trim().toLowerCase() === "english language") {
        questions = await fetchUTMEEnglishQuestions();
      } else {
        const tableName = tableNames[i] || tableNames[0];
        questions = await fetchUTMEQuestions(selected, tableName);
      }

      if (questions && Array.isArray(questions)) {
        setFetchedQuestions(prev => [...prev, { subject: selected, questions }]);
        setLoadedSubjects(prev => [...prev, selected]);

        console.log(`✅ Fetched ${questions.length} questions for ${selected}`);
      } else {
        console.warn(`⚠️ No questions fetched for ${selected}`);
      }
    }
  };

    fetchDataForSubjects();
  }, [subject]);


  useEffect(() => {
    if (subject && loadedSubjects.length === subject.length) {
      const delayTimer = setTimeout(() => {
        setStartCountdown(true);
      }, 500);
      return () => clearTimeout(delayTimer);
    }
  }, [loadedSubjects]);

  useEffect(() => {
    let timer;
    if (startCountdown) {
      timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [startCountdown]);

  useEffect(() => {
    if (countdown === 0) {
      if (subject.length === 1) {
        const flatQuestions = fetchedQuestions[0]?.questions || [];
        navigation.navigate('ALLpracticeScreen', {
          selectedSubjects: subject,
          mode: mode,
          time: time,
          questionsList: flatQuestions,
        });
      } else {
        navigation.navigate('ALL2practiceScreen', {
          selectedSubjects: subject,
          mode: mode,
          time: time,
          questionsList: fetchedQuestions,
        });
      }
    }
  }, [countdown]);

  const getSubjectData = (name) =>
    subjectIcons.find(s => s.name.toLowerCase() === name.toLowerCase());

  return (
    <View style={styles.container}>
      {startCountdown ? (
        <Text style={styles.title}>Starting in {countdown}...</Text>
      ) : (
        <Text style={styles.title}>Preparing Questions...</Text>
      )}

      {Array.isArray(subject) && subject.length > 0 ? (
        subject.map((subj, index) => {
          const data = getSubjectData(subj);
          const isLoaded = loadedSubjects.includes(subj);

          return (
            <View key={index} style={styles.iconWrap}>
              <Image source={{ uri: data?.imageUrl }} style={styles.icon} />
              <Text style={styles.subjectName}>{data?.name || subj}</Text>
              <View style={styles.statusArea}>
                {!isLoaded ? (
                  <LottieView
                    style={styles.lot}
                    source={require('../../lottie/time-loading.json')}
                    autoPlay
                    loop
                  />
                ) : (
                  <LottieView
                    style={styles.lot}
                    source={require('../../lottie/done.json')}
                    autoPlay
                    loop={false}
                  />
                )}
              </View>
            </View>
          );
        })
      ) : (
        <Text style={styles.loadingText}>No subjects selected</Text>
      )}
    </View>
  );
};

export default Body;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ededee',
    paddingVertical: hp('5%'),
  },
  lot: {
    height: wp('12%'),
    width: wp('12%'),
    marginLeft: 'auto',
  },
  title: {
    color: Colors.fontprimary,
    fontSize: wp('5%'),
    fontFamily: Fonts.italic,
    marginBottom: hp('2%'),
  },
  iconWrap: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('4%'),
    backgroundColor: Colors.bgsecondary,
    borderRadius: wp('3%'),
    paddingHorizontal: wp('3%'),
    paddingVertical: wp('3%'),
    width: wp('80%'),
    elevation: 1,
  },
  icon: {
    width: wp('14%'),
    height: wp('14%'),
    borderRadius: wp('10%'),
    resizeMode: 'cover',
  },
  subjectName: {
    fontSize: wp('4%'),
    color: Colors.fontprimary,
    fontFamily: Fonts.flashcards,
    marginLeft: wp('3%'),
  },
  statusArea: {
    marginLeft: 'auto',
  },
  countdownText: {
    marginTop: hp('1%'),
    fontSize: wp('5%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  },
  loadingText: {
    fontSize: wp('4%'),
    color: Colors.fontprimary,
    fontFamily: Fonts.flashcards,
  },
});

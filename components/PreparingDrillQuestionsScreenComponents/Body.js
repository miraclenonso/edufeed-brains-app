import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Image, ToastAndroid } from 'react-native';
import Fonts from '../../themes/font';
import Colors from '../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import LottieView from 'lottie-react-native';
import NetInfo from '@react-native-community/netinfo';
import fetchUTMEQuestions from '../../utils/ExamPractice/fetchUTMEQuestions';
import fetchDrillQuestions from '../../utils/ExamPractice/fetchDrillQuestions';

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

const Body = ({ subject, topic, question, navigation }) => {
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
    const fetchData = async () => {
      let questions;

      const tableName = `utme_${subject.toLowerCase().replace(/\s+/g, "_")}_questions`;
      questions = await fetchDrillQuestions({ subject, tableName, topic, limit: questions, questions });

      if (!Array.isArray(questions) || questions.length === 0) {
        ToastAndroid.show('No questions found.', ToastAndroid.SHORT);
        navigation.goBack();
        return;
      }

      const filtered = questions.filter(q =>
        q.topic?.toLowerCase().includes(topic.toLowerCase())
      );

      const shuffled = filtered.sort(() => Math.random() - 0.5);
      const limited = shuffled.slice(0, question);

      setFetchedQuestions(limited);
      setStartCountdown(true);
    };

    fetchData();
  }, []);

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
      navigation.navigate('TopicDrillScreen', {
        selectedSubjects: [subject], // wrap subject in array just like JAMB
        mode: "Topic Drill",
        time: null,
        questionsList: fetchedQuestions,
      });
    }
  }, [countdown]);

  const getSubjectData = (name) =>
    subjectIcons.find(s => s.name.toLowerCase() === name.toLowerCase());

  const data = getSubjectData(subject);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {startCountdown ? `Starting in ${countdown}...` : 'Preparing Questions...'}
      </Text>

      <View style={styles.iconWrap}>
        <Image source={{ uri: data?.imageUrl }} style={styles.icon} />
        <Text style={styles.subjectName}>{data?.name || subject}</Text>
        <View style={styles.statusArea}>
          {fetchedQuestions.length === 0 ? (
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
});

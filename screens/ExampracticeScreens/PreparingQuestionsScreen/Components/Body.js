import React, { useEffect, useState, useCallback } from 'react';  
import { useFocusEffect } from '@react-navigation/native';
import { StyleSheet, Text, View, Image, ToastAndroid } from 'react-native';
import Fonts from '../../../../themes/font';
import Colors from '../../../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import LottieView from 'lottie-react-native';
import NetInfo from '@react-native-community/netinfo';
import fetchUTMEQuestions from '../../../../utils/ExamPractice/fetchUTMEQuestions'; // 
import fetchUTMEEnglishQuestions from '../../../../utils/ExamPractice/fetchUTMEEnglishQuestions';

const subjectIcons = [
  { name: 'Mathematics', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/MATH.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL01BVEguanBnIiwiaWF0IjoxNzU0OTE3MTUzLCJleHAiOjE3NTIyOTE3MTUzfQ.O8hjb_GvHaVUOAks3BiolDiWL-onJY9A4hy6d_Yjxj8' },
  { name: 'English Language', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ENGLISH.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0VOR0xJU0guanBnIiwiaWF0IjoxNzU0OTE3NDIxLCJleHAiOjgwNjIxMTc0MjF9.5NatOM2EZY_iJEEi4QOVAKu0Pl3PWK16WKw27TZCp4E' },
  { name: 'Biology', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/BIOLOGY.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0JJT0xPR1kuanBnIiwiaWF0IjoxNzU0OTE3NjEwLCJleHAiOjgwNjIxMTc2MTB9.cr_NkjKFCA0o-5YhoqS78ea9Tw60wvUpT_GgQJgoBpc' },
  { name: 'Chemistry', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/CHEMISTRY.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NIRU1JU1RSWS5qcGciLCJpYXQiOjE3NTQ5MTc3NTIsImV4cCI6ODA2MjExNzc1Mn0.e7t42L_epE3NBJ5j8NxJr0KVLuNnhwBKtSisWZwr2Yg' },
  { name: 'Physics', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/PHYSICS.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL1BIWVNJQ1MuanBnIiwiaWF0IjoxNzU0OTE3OTIzLCJleHAiOjgwNjIxMTc5MjN9.AjUx9qWo_jYTH3W7QtgW33hhFGOdPGB832_X76Nvqr0' },
  { name: 'Economics', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ECONOMICS.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0VDT05PTUlDUy5qcGciLCJpYXQiOjE3NTQ5MTgwNjYsImV4cCI6ODA2MjExODA2Nn0.cjJJ8vQxwpwvBSE2BobiYR1g9GQcVYSYdLZ7bju1gro' },
  { name: 'Government', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/GOVERNMENT.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0dPVkVSTk1FTlQuanBnIiwiaWF0IjoxNzU0OTE4MjMyLCJleHAiOjgwNjIxMTgyMzJ9.7hU25XaQ2GxB_OiHP5z5c3DM4Qfgh2jZIrZlsTyxjyA' },
  { name: 'Account', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/ACCOUNT.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0FDQ09VTlQuanBnIiwiaWF0IjoxNzU0OTE4Mzk5LCJleHAiOjgwNjIxMTgzOTl9.GYpyMh7W6C-TBlZq6KZO81EGpaCMn900Zh5PRz6fOpg' },
  { name: 'Commerce', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/COMMERCE.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NPTU1FUkNFLnBuZyIsImlhdCI6MTc1NDkxODU4MCwiZXhwIjo4MDYyMTE4NTgwfQ.9lMXmQoXxH3ldGPDisCn8PMSziEuJjgA1uNowFRjCbY' },
  { name: 'Lit in Eng', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/LITINENG.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0xJVElORU5HLnBuZyIsImlhdCI6MTc1NDkxODk5MiwiZXhwIjo4MDYyMTE4OTkyfQ.O6DX3ftvec6ebV7aY9UBsitKSelAcw_7_f2fwLQRgr0' },
  { name: 'Geography', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/GEOGRAPHY.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0dFT0dSQVBIWS5wbmciLCJpYXQiOjE3NTQ5MTkxNDUsImV4cCI6ODA2MjExOTE0NX0.bYJCf_6srpmcKatBAJtvtmJ45325TWhjhpGzJadvUKU' },
  { name: 'Agric Science', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/AGRICSCIENCE.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0FHUklDU0NJRU5DRS5wbmciLCJpYXQiOjE3NTQ5MTkyODAsImV4cCI6ODA2MjExOTI4MH0.5uw6lkMckY51Fv2LeJTIc060UE5ILjJm-8vSI3K_j98' },
  { name: 'CRS', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/CRS.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0NSUy5wbmciLCJpYXQiOjE3NTQ5MTk0MzAsImV4cCI6ODA2MjExOTQzMH0.aGqjUJZCYXQ0NjbyRWQdrzq5vTl8mAsygx9Ycr5Tdf0' },
  { name: 'IRS', imageUrl: 'https://erswgwqdcototxoofplu.supabase.co/storage/v1/object/sign/subject-icons/IRS.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYmI2OGE1Yi01ODQ5LTQ5YmQtYWIyOS03MGY2MzQ5NTZhOWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzdWJqZWN0LWljb25zL0lSUy5wbmciLCJpYXQiOjE3NTQ5MTk3MTAsImV4cCI6ODA2MjExOTcxMH0.3hVH3T_7EzrgjGUDtXOlrc0Cev9mr99UCctm_19X87o' }
];

const Body = ({ subject, navigation, mode, time, tableNames }) => {
  const [loadedSubjects, setLoadedSubjects] = useState([]);
  const [countdown, setCountdown] = useState(3);
  const [startCountdown, setStartCountdown] = useState(false);
  const [fetchedQuestions, setFetchedQuestions] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const unsubscribe = NetInfo.addEventListener(state => {
        if (!state.isConnected) {
          ToastAndroid.show('No Internet Connection', ToastAndroid.SHORT);
          setTimeout(() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            }
          }, 1000);
        }
      });
      
      return () => unsubscribe(); // cleanup
    }, [navigation])
  );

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
                    source={require('../../../../assets/lottie/time-loading.json')}
                    autoPlay
                    loop
                  />
                ) : (
                  <LottieView
                    style={styles.lot}
                    source={require('../../../../assets/lottie/done.json')}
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

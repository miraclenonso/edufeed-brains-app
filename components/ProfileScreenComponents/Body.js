import { StyleSheet, Text, View, Image, Pressable, Animated } from 'react-native'
import React, { useRef, useState, useEffect, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import supabase from '../../supabase/supabase';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'
import Colors from '../../themes/colors'
import Fonts from '../../themes/font'

const Body = ({navigation}) => {

  const [name, setName] = useState('');
  const [exam, setExam] = useState('');
  const [username, setUsername] = useState('');
  const [gender, setGender] = useState('');
  const [grade, setGrade] = useState('');
  const [email, setEmail] = useState('');  
  const [profileUrl, setProfileUrl] = useState('');
  
  useFocusEffect(
    useCallback(() => {
      const fetchUserData = async () => {
        try {
          // ✅ Load from AsyncStorage first
          const localData = await AsyncStorage.getItem('user_data');
          if (localData) {
            const parsed = JSON.parse(localData);
            setName(parsed.name || '');
            setExam(parsed.exam || '');
            setUsername(parsed.username || '');
            setGender(parsed.gender || '');
            setGrade(parsed.grade || '');
            setEmail(parsed.email || '');
            setProfileUrl(parsed.profile_url || '');
            return;
          }
  
          // ✅ Fallback to Supabase
          const { data: sessionData } = await supabase.auth.getSession();
  
          if (sessionData?.session?.user) {
            const userId = sessionData.session.user.id;
  
            const { data: userData, error } = await supabase
              .from('users')
              .select('name, exam, username, gender, grade, email, profile_url')
              .eq('id', userId)
              .single();
  
            if (!error && userData) {
              setName(userData.name || '');
              setExam(userData.exam || '');
              setUsername(userData.username || '');
              setGender(userData.gender || '');
              setGrade(userData.grade || '');
              setEmail(userData.email || '');
              setProfileUrl(userData.profile_url || '');
  
              // ✅ Save to AsyncStorage
              await AsyncStorage.setItem('user_data', JSON.stringify(userData));
            } else {
              console.error("❌ Supabase error fetching user data:", error?.message);
            }
          }
        } catch (err) {
          console.error("❌ Unexpected error:", err);
        }
      };
  
      fetchUserData();
    }, [])
  );  

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      friction: 3,
      tension: 40,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 3,
      tension: 40,
    }).start();
  };

  return (
    <View style={styles.mainBG}>
      <View style={styles.profilePicUI}>
        <Image
          style={[  styles.profilePic, { tintColor: profileUrl ? undefined : '#B0B0B0' } ]}
          source={  profileUrl? { uri: profileUrl } : require('../../images/profile-image.png') }
        />
        <Text style={styles.nameText}>{name || 'User'}</Text>
        <Text style={styles.subText}>Student | {exam || 'N/A'} Candidate</Text>
      </View>

      <View style={styles.sectionUI}>

        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/profile-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Username</Text>
            <Text style={styles.sectionText}>@{username || 'username'}</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/info-icon.png')} />
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/class-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Class Level</Text>
            <Text style={styles.sectionText}>{grade || 'Not Set'}</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/info-icon.png')} />
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/share-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Exam Type</Text>
            <Text style={styles.sectionText}>{exam || 'N/A'}</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/info-icon.png')} />
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/gender-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Gender</Text>
            <Text style={styles.sectionText}>{gender || 'Unknown'}</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/info-icon.png')} />
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/email.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Email</Text>
            <Text style={styles.sectionText}>{email || 'Not Available'}</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/info-icon.png')} />
        </View>
      </View>

      {/* Logout Button */}
      <Pressable
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={() => global.openConfirmation?.()}
    >
      <Animated.View style={[styles.logoutButton, { transform: [{ scale: scaleAnim }] }]}>
        <Text style={styles.logoutText}>Logout</Text>
      </Animated.View>
    </Pressable>
    </View>
  )
}

export default Body

const styles = StyleSheet.create({
  mainBG: {
    marginTop: wp("10%"),
  },
  profilePicUI: {
    alignItems: 'center',
    marginBottom: wp('5%'),
  },
  profilePic: {
    height: wp("22%"),
    width: wp("22%"),
    borderRadius: 50,
  },
  nameText: {
    fontSize: wp("5%"),
    fontFamily: Fonts.bold,
    color: Colors.fontprimary,
    marginTop: wp("3%"),
  },
  subText: {
    fontSize: wp("3.8%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    marginTop: wp("1%"),
  },
  sectionUI: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    paddingVertical: wp('4%'),
    paddingHorizontal: wp('4%'),
    marginBottom: wp('3%'),
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: wp('2%'),
  },
  sectionTextContainer: {
    flex: 1,
  },
  labelText: {
    fontSize: wp('3.2%'),
    fontFamily: Fonts.secondary,
    color: '#888',
  },
  sectionText: {
    fontSize: wp('4.3%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  },
  icon: {
    width: wp('5.5%'),
    height: wp('5.5%'),
    tintColor: Colors.fontprimary,
    marginRight: wp('4%'),
  },
  arrowIcon: {
    width: wp('4.5%'),
    height: wp('4.5%'),
    tintColor: '#CDCDCD',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: wp('1.5%'),
    marginLeft: wp('10%'),
  },
  logoutButton: {
    backgroundColor: Colors.orangespecial,
    borderRadius: wp('2%'),
    paddingVertical: wp('2.5%'),
    marginTop: wp('5%'),
    alignItems: 'center',
    width: '35%',
  },
  logoutText: {
    color: '#fff', // red text
    fontSize: wp('4.5%'),
    fontFamily: Fonts.secondary,
  },
})

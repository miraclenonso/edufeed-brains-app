// Body.js
import { StyleSheet, Text, View, Image, TextInput, Keyboard, TouchableOpacity, ToastAndroid } from 'react-native'
import React, { useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import supabase from '../../supabase/supabase'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import Colors from '../../themes/colors'
import Fonts from '../../themes/font'
import Header from './Header'
import BottomSheet from './BottomSheet'

const Body = ({ navigation }) => {
  
  const [name, setName] = useState('');
  const [exam, setExam] = useState('');
  const [username, setUsername] = useState('');
  const [gender, setGender] = useState('');
  const [grade, setGrade] = useState('');
  const [email, setEmail] = useState('');
  const [profileUrl, setProfileUrl] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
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
  }, []);

  const handleSaveChanges = async () => {
    Keyboard.dismiss();
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData?.session?.user) {
        const userId = sessionData.session.user.id;
  
        const updatedData = {
          name,
          gender
        };
  
        const { error } = await supabase
          .from('users')
          .update(updatedData)
          .eq('id', userId);
  
        if (error) {
          console.error("❌ Failed to update profile:", error.message);
          ToastAndroid.show('Failed to update profile.', ToastAndroid.SHORT);
          return;
        }
  
        // Update AsyncStorage
        const storedData = await AsyncStorage.getItem('user_data');
        let userData = storedData ? JSON.parse(storedData) : {};
        const newUserData = { ...userData, ...updatedData };
        await AsyncStorage.setItem('user_data', JSON.stringify(newUserData));
  
        ToastAndroid.show('Profile updated!', ToastAndroid.SHORT);
        navigation.navigate('ProfileScreen');
      }
    } catch (err) {
      console.error("❌ Unexpected error saving changes:", err);
      ToastAndroid.show('Something went wrong.', ToastAndroid.SHORT);
    }
  };  

  const handleGenderSelect = (selectedGender) => {
    setGender(selectedGender);
    setIsVisible(false);
  };

  return (
    <View style={styles.mainBG}>
      <Header navigation={navigation} onSaveChanges={handleSaveChanges} />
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
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/name-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Name</Text>
            <TextInput
              style={[styles.sectionText, { paddingVertical: 0, paddingHorizontal: 0, paddingTop: 0, paddingBottom: 0, marginTop: 0, marginLeft: 0 }]}
              value={name}
              onChangeText={setName}
              underlineColorAndroid="transparent"
              placeholderTextColor={Colors.fontprimary}
            />
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/edit-icon.png')} />
        </View>

        <View style={styles.divider} />

        <TouchableOpacity onPress={() => setIsVisible(true)} style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../images/gender-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Gender</Text>
            <Text style={styles.sectionText}>{gender || 'Unknown'}</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../images/edit-icon.png')} />
        </TouchableOpacity>
      </View>

      {/* BottomSheet as component */}
      <BottomSheet
        isVisible={isVisible}
        closeSheet={() => setIsVisible(false)}
        handleGenderSelect={handleGenderSelect}
      />
    </View>
  );
};

export default Body;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    paddingTop: wp("1.5%"),
    paddingHorizontal: wp("6%"),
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
});

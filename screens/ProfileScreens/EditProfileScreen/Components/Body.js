import { StyleSheet, Text, View, Image, TextInput, Keyboard, TouchableOpacity, ToastAndroid } from 'react-native'
import React, { useState, useEffect } from 'react'
import supabase from '../../../../supabase/supabase'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'
import Colors from '../../../../themes/colors'
import Fonts from '../../../../themes/font'
import Header from './Header'
import BottomSheet from './BottomSheet'
import { setUserData, getUserData } from '../../../../storage/userData'

const Body = ({ navigation }) => {
  
  const [name, setName] = useState('');
  const [exam, setExam] = useState('');
  const [username, setUsername] = useState('');
  const [gender, setGender] = useState('');
  const [grade, setGrade] = useState('');
  const [email, setEmail] = useState('');
  const [profileUrl, setProfileUrl] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  
  // ✅ Load from MMKV only
  useEffect(() => {
    try {
      const localData = getUserData();
      if (localData) {
        setName(localData.name || '');
        setExam(localData.exam || '');
        setUsername(localData.username || '');
        setGender(localData.gender || '');
        setGrade(localData.grade || '');
        setEmail(localData.email || '');
        setProfileUrl(localData.profile_url || '');
      }
    } catch (err) {
      console.error("❌ Error reading MMKV user data:", err);
    }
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
  
        // ✅ Update MMKV
        const currentData = getUserData() || {};
        const newUserData = { ...currentData, ...updatedData };
        setUserData(newUserData);
  
        ToastAndroid.show('Profile updated!', ToastAndroid.SHORT);
        navigation.goBack();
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
          source={  profileUrl? { uri: profileUrl } : require('../../../../assets/images/ProfileIcons/profile-image.png') }
        />
        <Text style={styles.nameText}>{name || 'User'}</Text>
        <Text style={styles.subText}>Student | {exam || 'N/A'} Candidate</Text>
      </View>

      <View style={styles.sectionUI}>
        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../../../assets/images/ProfileIcons/profile-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Username</Text>
            <Text style={styles.sectionText}>@{username || 'username'}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../../../assets/images/ProfileIcons/name-icon.png')} />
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
          <Image style={styles.arrowIcon} source={require('../../../../assets/images/ProfileIcons/edit-icon.png')} />
        </View>

        <View style={styles.divider} />

        <TouchableOpacity onPress={() => {Keyboard.dismiss(); setIsVisible(true);}} style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../../../assets/images/ProfileIcons/gender-icon.png')} />
          <View style={styles.sectionTextContainer}>
            <Text style={styles.labelText}>Gender</Text>
            <Text style={styles.sectionText}>{gender || 'Unknown'}</Text>
          </View>
          <Image style={styles.arrowIcon} source={require('../../../../assets/images/ProfileIcons/edit-icon.png')} />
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

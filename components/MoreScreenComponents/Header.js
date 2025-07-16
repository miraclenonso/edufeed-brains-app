import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import React, { useState, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import Fonts from '../../themes/font';
import Colors from '../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import supabase from '../../supabase/supabase';

const Header = ({navigation}) => {

  const [name, setName] = useState('');
  const [profileUrl, setProfileUrl] = useState('');

  useFocusEffect(
    useCallback(() => {
      const fetchUserData = async () => {
        try {
          // ✅ Try loading from AsyncStorage first
          const localData = await AsyncStorage.getItem('user_data');
          if (localData) {
            const parsed = JSON.parse(localData);
            setName(parsed.name || '');
            setProfileUrl(parsed.profile_url || '');
            return;
          }
  
          // ✅ Fallback to Supabase
          const { data: sessionData } = await supabase.auth.getSession();
  
          if (sessionData?.session?.user) {
            const userId = sessionData.session.user.id;
  
            const { data: userData, error } = await supabase
              .from('users')
              .select('name, profile_url')
              .eq('id', userId)
              .single();
  
            if (!error && userData) {
              setName(userData.name || '');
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


  return (
    <View style={styles.mainBG}>
      <View>
        <Image
          style={[  styles.profilePic, { tintColor: profileUrl ? undefined : '#B0B0B0' } ]}
          source={  profileUrl? { uri: profileUrl } : require('../../images/profile-image.png') }
        />
      </View>
      <View style={styles.secondUI}>
        <View>
          <Text style={styles.nameTXT}>{name || 'User'}</Text>
        </View>
        <Pressable onPress={()=> navigation.navigate("ProfileScreen")} style={styles.subtwoUI}>
          <Text style={styles.viewProfileTXT}>View Profile</Text>
          <Image style={styles.arrowICON} source={require('../../images/right-arrow.png')}/>
        </Pressable>
      </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
    profilePic: {
        height: wp("14%"),
        width: wp("14%"),
        borderRadius: 40,
    },
    mainBG: {
        display: 'flex',
        flexDirection: 'row',
    },
    secondUI: {
        justifyContent: 'center',
        marginLeft: 7,
    },
    nameTXT: {
        fontFamily: Fonts.primary,
        fontSize: wp('5%'),
        color: Colors.fontprimary,
    },
    viewProfileTXT: {
        fontFamily: Fonts.secondary,
        fontSize: wp('4%'),
        color: Colors.orangespecial,
    },
    arrowICON: {
        height: wp("5.5%"),
        width: wp("5.5%"),
        tintColor: Colors.orangespecial,
        resizeMode: 'cover',
    },
    subtwoUI: {
        display: 'flex',
        flexDirection: 'row',
    }
})
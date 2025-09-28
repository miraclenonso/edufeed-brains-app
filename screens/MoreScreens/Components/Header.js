import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import React, { useState, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import Fonts from '../../../themes/font';
import Colors from '../../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { getUserData } from '../../../storage/userData';

const Header = ({navigation}) => {

  const [name, setName] = useState('');
  const [profileUrl, setProfileUrl] = useState('');

  // 🔍 Load user data from MMKV when screen is focused
    useFocusEffect(
      useCallback(() => {
        try {
          const localData = getUserData(); // ✅ MMKV fetch (already parsed JSON)
          if (localData) {
            setName(localData.name || '');
            setProfileUrl(localData.profile_url || '');
          }
        } catch (err) {
          console.error("❌ Error reading MMKV user data:", err);
        }
      }, [])
    );

  return (
    <View style={styles.mainBG}>
      <View>
        <Image
          style={[  styles.profilePic, { tintColor: profileUrl ? undefined : '#B0B0B0' } ]}
          source={  profileUrl? { uri: profileUrl } : require('../../../assets/images/ProfileIcons/profile-image.png') }
        />
      </View>
      <View style={styles.secondUI}>
        <View>
          <Text style={styles.nameTXT}>{name || 'User'}</Text>
        </View>
        <Pressable onPress={()=> navigation.navigate("ProfileScreen")} style={styles.subtwoUI}>
          <Text style={styles.viewProfileTXT}>View Profile</Text>
          <Image style={styles.arrowICON} source={require('../../../assets/images/OtherIcons/right-arrow.png')}/>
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
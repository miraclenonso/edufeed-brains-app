import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import React, { useState, useCallback } from 'react';
import Fonts from '../../themes/font';
import Colors from '../../themes/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import supabase from '../../supabase/supabase';
import { useFocusEffect } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Header = ({ name, exam, navigation }) => {

  const [showRedDot, setShowRedDot] = useState(false);

  const nextNotificationScreen = () => {
    navigation.replace("NotificationScreen");
  };

  useFocusEffect(
    useCallback(() => {
      const checkForNewNotifications = async () => {
        const localData = await AsyncStorage.getItem('user_data');
        if (!localData) return;
      
        const parsed = JSON.parse(localData);
        const uid = parsed.id;
      
        // ✅ Get latest notification
        const { data: latestNotif, error: notifErr } = await supabase
          .from('notifications')
          .select('created_at')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();
      
        if (notifErr) {
          console.error("❌ Error fetching latest notification:", notifErr.message);
          return;
        }
      
        // ✅ Get user's last_opened from notification_opens
        const { data: openedData, error: openErr } = await supabase
          .from('notification_opens')
          .select('last_opened')
          .eq('user_id', uid)
          .single();
      
        if (openErr) {
          console.error("❌ Error fetching user's last opened time:", openErr.message);
          return;
        }
      
        const lastOpened = openedData?.last_opened;
        const latestCreated = latestNotif?.created_at;
      
        // ✅ Logic: No lastOpened means new user → red dot must not show
        if (!lastOpened) {
          setShowRedDot(false);
          return;
        }
      
        // ✅ Compare timestamps
        const showDot = new Date(latestCreated) > new Date(lastOpened);
        setShowRedDot(showDot);
      };      
  
      checkForNewNotifications();
    }, [])
  );

  return (
    <View>
      <View style={styles.theUI}>
        <View style={styles.nameSection}>
          <Text style={styles.nameTxt}>Hi, {name || 'User'}!</Text>
          <Text style={styles.classTxt}>{exam || '...'}</Text>
        </View>
        <Pressable onPress={nextNotificationScreen}>
          <View>
            <Image
              style={styles.iconNotification}
              source={require("../../images/notification-icon.png")}
            />
            {showRedDot && (
              <View style={styles.redDot} />
            )}
          </View>
        </Pressable>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  theUI: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nameSection: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  nameTxt: {
    fontSize: hp("2.5%"),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
  },
  classTxt: {
    fontSize: hp("1.6%"),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
    marginTop: hp("0.2%"),
  },
  iconNotification: {
    width: wp('6.3%'),
    height: wp('6.3%'),
    resizeMode: 'contain',
    tintColor: Colors.fontsecondary,
  },
  redDot: {
    position: 'absolute',
    top: hp('-0.1%'),
    right: wp('0.3%'),
    width: wp('2.2%'),
    height: wp('2.2%'),
    borderRadius: wp('1.1%'),
    backgroundColor: '#E53935',
  },
});

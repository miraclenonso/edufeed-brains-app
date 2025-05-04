import { Image, StatusBar, Text, View } from 'react-native'
import React, { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors'
import Header from '../../components/ViewNotificationScreenComponents/Header';
import Body from '../../components/ViewNotificationScreenComponents/Body';
import styles from '../../styles/NotificationScreenStyles/ViewNotificationStyles';
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const ViewNotificationScreen = ({navigation}) => {

  useFocusEffect(
  useCallback(() => {
    const setNavBarColor = async () => {
      try {
        await changeNavigationBarColor(Colors.bgprimary, true); // Just an example
      } catch (error) {
        console.log('Failed to set nav color:', error);
      }
    };

    setNavBarColor();
  }, [])
);

  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <Header navigation={navigation}/>
      <Body/>
    </View>
  )
}

export default ViewNotificationScreen;
import { Image, StatusBar, Text, View, BackHandler } from 'react-native'
import React, { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors'
import Header from '../../components/ViewNotificationScreenComponents/Header';
import Body from '../../components/ViewNotificationScreenComponents/Body';
import styles from '../../styles/NotificationScreenStyles/ViewNotificationStyles';
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';

const ViewNotificationScreen = ({navigation, route}) => {

  const { title, message, image_url, created_at } = route.params;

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

 // FOR MOVING BACK

 useFocusEffect(
  useCallback(() => {
    const onBackPress = () => {
      navigation.goBack(); // Go back to the previous screen
      return true; // Indicate we handled the back press
    };
    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription.remove();
  }, [navigation])
);

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <Header navigation={navigation}/>
      <Body title={title} message={message} image_url={image_url} created_at={created_at} />
    </SafeAreaView>
  )
}

export default ViewNotificationScreen;
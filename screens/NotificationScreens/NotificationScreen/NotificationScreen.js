import { StatusBar, View, BackHandler } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Header from './Components/Header'
import ShimmerLoading from './Components/ShimmerLoading';
import Notification from './Components/Notification';
import NoNotification from './Components/NoNotification';
import styles from '../../../styles/NotificationScreenStyles/NotificationScreenStyle'
import Colors from '../../../themes/colors'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';

const NotificationScreen = ({navigation, route}) => {

  const [show, setShow] = useState(false);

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

  const backPressed =()=> {
    if(route.params?.fromMenu) {
      navigation.goBack();
    } else{
      navigation.navigate("HomeScreen");
    }
  }
  
  // FOR MOVING BACK

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        backPressed();
        return true; // Indicate we handled the back press
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [navigation])
  );

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <Header navigation={navigation} backPressed={backPressed} />
      {/* <Notification navigation={navigation}/> */}
      <Notification navigation={navigation}/>
    </SafeAreaView>
  )
}

export default NotificationScreen;
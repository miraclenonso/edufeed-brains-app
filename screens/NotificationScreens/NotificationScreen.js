import { StatusBar, View, BackHandler } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Header from '../../components/NotificationComponents/Header'
import ShimmerLoading from '../../components/NotificationComponents/ShimmerLoading';
import Notification from '../../components/NotificationComponents/Notification';
import NoNotification from '../../components/NotificationComponents/NoNotification';
import styles from '../../styles/NotificationScreenStyles/NotificationScreenStyle'
import Colors from '../../themes/colors'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const NotificationScreen = ({navigation}) => {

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

  //TEMPORARY ..REMOVE  LATER

  useEffect(()=>{
    const timer = setTimeout(()=> setShow(true), 2500);
    return ()=> clearTimeout(timer);
  },[]);


  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <Header navigation={navigation}/>
      {/* <Notification navigation={navigation}/> */}
      {show? <Notification navigation={navigation}/> : <ShimmerLoading/>  }
    </View>
  )
}

export default NotificationScreen;
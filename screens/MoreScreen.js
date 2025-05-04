import { StatusBar, Text, View } from 'react-native'
import React, { useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import styles from '../styles/MoreScreenStyle'
import Colors from '../themes/colors'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import BottomMenu from '../components/MoreScreenComponents/BottomMenu'

const MoreScreen = ({navigation}) => {

  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor("white", false); // Or whatever color Home should have
        } catch (error) {
          console.log('Failed to set navigation bar color:', error);
        }
      };

      setNavBarColor();
    }, [])
  );

  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <View>
        <Text>MORE</Text>
      </View>
      <View style={styles.bottomUI}>
        <BottomMenu navigation={navigation}/>
      </View>
    </View>
  )
}

export default MoreScreen;
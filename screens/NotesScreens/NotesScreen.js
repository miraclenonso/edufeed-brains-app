import { StatusBar, Text, View } from 'react-native'
import React, { useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import styles from '../../styles/NotesScreenStyles/NotesScreenStyle'
import Colors from '../../themes/colors'
import Speech from '../../components/NotesScreenComponents/Speech'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import BottomMenu from '../../components/NotesScreenComponents/BottomMenu'

const NotesScreen = ({navigation}) => {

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
      <View style={{flex: 1}}>
        <Text>NOTES</Text>
        <Speech/>
      </View>
      <View style={styles.bottomUI}>
        <BottomMenu navigation={navigation} />
      </View>
    </View>
  )
}

export default NotesScreen;
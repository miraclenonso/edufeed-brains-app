import { StatusBar, View, BackHandler, ScrollView,Text } from 'react-native'
import React, { useCallback, useEffect } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import styles from '../styles/MoreScreenStyle'
import Colors from '../themes/colors'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import BottomMenu from '../components/MoreScreenComponents/BottomMenu'
import Body from '../components/MoreScreenComponents/Body'
import { SafeAreaView } from 'react-native-safe-area-context'

const MoreScreen = ({navigation}) => {

  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor("white", false);
        } catch (error) {
          console.log('Failed to set navigation bar color:', error);
        }
      };
      setNavBarColor();
    }, [])
  );

  useEffect(() => {
    const backAction = () => {
      BackHandler.exitApp();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, []);

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"} />
      
      {/* Scrollable content */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <Body navigation={navigation} />
      </ScrollView>

      {/* Fixed bottom menu */}
      <View style={styles.bottomUI}>
        <View style={{backgroundColor: Colors.bgprimary, height: 10,}}>
          
        </View>
        <BottomMenu navigation={navigation} />
      </View>
    </SafeAreaView>
  )
}

export default MoreScreen;

import { StatusBar, View, StyleSheet, BackHandler, Keyboard } from 'react-native'
import React, { useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import Colors from '../../themes/colors'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import Header from '../../components/SearchNoteContentsScreenComponents/Header'
import Body from '../../components/SearchNoteContentsScreenComponents/Body'
import { SafeAreaView } from 'react-native-safe-area-context'

const SearchNoteContentsScreen = ({navigation}) => {

  const handleBackPress = () => {
    Keyboard.dismiss();
    setTimeout(() => {
      navigation.goBack(); 
    }, 100); 
  };

  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor(Colors.bgprimary, false); // Or whatever color Home should have
        } catch (error) {
          console.log('Failed to set navigation bar color:', error);
        }
      };

      setNavBarColor();
    }, [])
  );

  //FOR MOVING BACK

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        handleBackPress();
        return true; // Indicate we handled the back press
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [navigation])
  );

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <Header navigation={navigation} handleBackPress={handleBackPress} />
      <View style={{flex: 1}}>
        <Body navigation={navigation} />
      </View>
    </SafeAreaView>
  )
}

export default SearchNoteContentsScreen;

const styles = StyleSheet.create({
  mainBG: {
        flex: 1,
        backgroundColor: Colors.bgprimary,
        paddingTop: wp("1.5%"),
        paddingHorizontal: wp("6%"),
    },
})
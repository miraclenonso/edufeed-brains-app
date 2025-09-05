import { StatusBar, View, StyleSheet, BackHandler } from 'react-native'
import React, { useCallback, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import Colors from '../../themes/colors'
import Header from '../../components/ViewNoteTopicsScreenComponents/Header'
import SearchBar from '../../components/ViewNoteTopicsScreenComponents/SearchBar'
import NOTEUTME from '../../components/ViewNoteTopicsScreenComponents/NOTEUTME'
import NOTESS from '../../components/ViewNoteTopicsScreenComponents/NOTESS'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import { SafeAreaView } from 'react-native-safe-area-context'

const ViewNoteTopicsScreen = ({navigation, route}) => {

  const {title} = route.params;

  const [searchText, setSearchText] = useState('');

  const theClass = "UTME";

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
      <View style={{flex: 1}}>
        <Header title={title} navigation={navigation}/>
        <SearchBar searchText={searchText} setSearchText={setSearchText}/>
        {theClass === "UTME" && (
          <>
          <NOTEUTME navigation={navigation} searchText={searchText}/>
          </>
        )}
        {theClass === "Senior" && (
          <>
          <NOTESS navigation={navigation} searchText={searchText}/>
          </>
        )}
      </View>
    </SafeAreaView>
  )
}

export default ViewNoteTopicsScreen;

const styles = StyleSheet.create({
  mainBG: {
        flex: 1,
        backgroundColor: Colors.bgprimary,
        paddingTop: wp("1.5%"),
        paddingHorizontal: wp("6%"),
    },
})
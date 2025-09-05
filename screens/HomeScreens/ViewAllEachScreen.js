import { StatusBar, View, StyleSheet, BackHandler } from 'react-native'
import React, { useCallback, useEffect } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import Colors from '../../themes/colors'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import Header from '../../components/ViewAllEachScreenComponents/Header'
import Description from '../../components/ViewAllEachScreenComponents/Description'
import SubjUTME from '../../components/ViewAllEachScreenComponents/SubjUTME'
import { SafeAreaView } from 'react-native-safe-area-context'

const ViewAllEachScreen = ({ navigation, route }) => {

  const {Subject, imgUrl} = route.params;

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
        navigation.navigate("HomeScreen"); // Go back to the previous screen
        return true; // Indicate we handled the back press
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [navigation])
  );

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <Header subject={Subject} imageUrl={imgUrl} navigation={navigation} />
      <View style={{flex: 1}}>
        <Description subject={Subject}/>
        <SubjUTME subject={Subject} navigation={navigation}/>
      </View>
    </SafeAreaView>
  )
}

export default ViewAllEachScreen;

const styles = StyleSheet.create({
  mainBG: {
        flex: 1,
        backgroundColor: Colors.bgprimary,
        paddingTop: wp("1.5%"),
        paddingHorizontal: wp("6%"),
    },
})
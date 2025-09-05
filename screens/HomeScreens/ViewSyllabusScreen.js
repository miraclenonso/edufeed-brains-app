import { StatusBar, View, StyleSheet, InteractionManager, BackHandler } from 'react-native'
import React, { useCallback, useState, useEffect } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import Colors from '../../themes/colors'
import changeNavigationBarColor from 'react-native-navigation-bar-color'
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import Header from '../../components/ViewSyllabusComponents/Header'
import Body from '../../components/ViewSyllabusComponents/Body'
import Loading from '../../components/ViewSyllabusComponents/Loading'
import ModalInfo from '../../components/ViewSyllabusComponents/ModalInfo'
import { SafeAreaView } from 'react-native-safe-area-context'

const ViewSyllabusScreen = ({ navigation, route }) => {
  const { Subject } = route.params;
  const [isReady, setIsReady] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor(Colors.bgprimary, false);
        } catch (error) {
          console.log('Failed to set navigation bar color:', error);
        }
      };
      setNavBarColor();
    }, [])
  );

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      setIsReady(true);
    });
    return () => task.cancel();
  }, []);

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
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"} />
      <Header Subject={Subject} navigation={navigation} openModal={() => setModalVisible(true)} />
      <View style={{ flex: 1 }}>
        {isReady ? <Body Subject={Subject} /> : <Loading />}
      </View>
      {isModalVisible && (
        <ModalInfo isVisible={isModalVisible} onClose={() => setModalVisible(false)} />
      )}
    </SafeAreaView>
  )
}

export default ViewSyllabusScreen;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
    paddingTop: wp("1.5%"),
    paddingHorizontal: wp("6%"),
  },
})
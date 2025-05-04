import React, { useCallback } from 'react';
import { StatusBar, Text, View, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import changeNavigationBarColor from 'react-native-navigation-bar-color';

import styles from '../../styles/PracticeScreenStyles/PracticeScreenStyle';
import Colors from '../../themes/colors';

import BottomMenu from '../../components/PracticeComponents/BottomMenu';
import Header from '../../components/PracticeComponents/Header';
import MainView1 from '../../components/PracticeComponents/MainView1';

const PracticeScreen = ({ navigation }) => {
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

  return (
    <View style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle="dark-content" />

      <View style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <Header />
          <MainView1 navigation={navigation} />
        </ScrollView>
      </View>

      <View style={styles.bottomUI}>
        <BottomMenu navigation={navigation} />
      </View>
    </View>
  );
};

export default PracticeScreen;
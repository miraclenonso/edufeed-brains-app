import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const Switch = ({ setCurrentTab }) => {
  const [activeTab, setActiveTab] = useState('Learn');

  return (
    <View style={styles.mainBG}>
      <View style={styles.tabMainBG}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Learn' && styles.activeTab]}
          onPress={() => {setActiveTab('Learn'); setCurrentTab('TAB1');}}
        >
          <Text style={[styles.tabText, activeTab === 'Learn' && styles.activeText]}>
            Learn
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Practice' && styles.activeTab]}
          onPress={() => {setActiveTab('Practice'); setCurrentTab('TAB2');}}
        >
          <Text style={[styles.tabText, activeTab === 'Practice' && styles.activeText]}>
            Practice
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Switch;

const styles = StyleSheet.create({
  mainBG: {
    alignItems: 'center',
    marginTop: wp("5%"),
  },
  tabMainBG: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp("80%"),
    height: wp("11%"),
    borderRadius: wp("6%"),
    backgroundColor: '#f2f2f2',
    padding: wp("1%"),
    borderWidth: 1,
    borderColor: '#ccc',
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: wp("5%"),
  },
  activeTab: {
    backgroundColor: "#F28C6B",
  },
  tabText: {
    fontSize: wp("4%"),
    fontFamily: Fonts.secondary,
    color: '#666',
  },
  activeText: {
    color: '#fff',
    fontFamily: Fonts.primary,
  },
});
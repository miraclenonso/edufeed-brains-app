import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const Switch = ({ setCurrentTab }) => {
  const [activeTab, setActiveTab] = useState('Subjects');

  return (
    <View style={styles.mainBG}>
      <View style={styles.tabMainBG}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Subjects' && styles.activeTab]}
          onPress={() => {setActiveTab('Subjects'); setCurrentTab('TAB1');}}
        >
          <Text style={[styles.tabText, activeTab === 'Subjects' && styles.activeText]}>
            Subjects
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'History' && styles.activeTab]}
          onPress={() => {setActiveTab('History'); setCurrentTab('TAB2');}}
        >
          <Text style={[styles.tabText, activeTab === 'History' && styles.activeText]}>
            History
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
    marginBottom: wp("5%"),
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
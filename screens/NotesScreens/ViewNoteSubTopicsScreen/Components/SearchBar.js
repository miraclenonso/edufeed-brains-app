import { StyleSheet, TextInput, View, Image } from 'react-native';
import React, { useState } from 'react';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const SearchBar = ({ searchText, setSearchText }) => {

  return (
    <View style={styles.mainUI}>
      <View style={styles.searchUI}>
        <TextInput
          style={styles.txtUI}
          placeholder="What note are you looking for?"
          placeholderTextColor={Colors.fontsecondary}
          value={searchText}
          onChangeText={setSearchText}
        />
        <Image
          style={styles.searchICON}
          source={require("../../../../assets/images/OtherIcons/search-icon.png")}
        />
      </View>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  searchUI: {
    height: hp("7.5%"),
    width: "100%",
    backgroundColor: 'white',
    borderRadius: 15,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderWidth: 0.95,
    borderColor: Colors.fontsecondary,
  },
  mainUI: {
    alignItems: 'center',
    marginTop: 20,
  },
  searchICON: {
    height: hp("4%"),
    width: wp("4%"),
    resizeMode: 'contain',
    tintColor: Colors.fontsecondary,
  },
  txtUI: {
    color: Colors.fontsecondary,
    fontFamily: Fonts.secondary,
    fontSize: hp("2%"),
    flex: 1,
    padding: 0, // removes default padding in Android
  }
});
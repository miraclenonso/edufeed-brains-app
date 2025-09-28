import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import React from 'react';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const SearchBar = ({navigation}) => {
  return (
    <View style={styles.mainUI}>
      <Pressable onPress={()=> navigation.navigate("SearchNoteContentsScreen")} style={styles.searchUI}>
        <View>
          <Text style={styles.txtUI}>What note do you want to read?</Text>
        </View>
        <View>
          <Image style={styles.searchICON} source={require("../../../../assets/images/OtherIcons/search-icon.png")} />
        </View>
      </Pressable>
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
  }
});
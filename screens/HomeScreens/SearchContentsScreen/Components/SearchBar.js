import { StyleSheet, TextInput, View, Image, Text } from 'react-native';
import React from 'react';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const SearchBar = React.forwardRef(({ query, setQuery, autoFocus }, ref) => {
  return (
    <View style={styles.mainUI}>
      <View style={styles.searchUI}>
        <View style={{ flex: 1 }}>
          <TextInput
            ref={ref}
            style={styles.txtUI}
            placeholder="What would you like to study today?"
            placeholderTextColor={Colors.fontsecondary}
            value={query}
            onChangeText={setQuery}
            autoFocus={autoFocus}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
        </View>
        <View style={styles.iconContainer}>
          <Image
            style={styles.searchICON}
            source={require("../../../../assets/images/OtherIcons/search-icon.png")}
          />
        </View>
      </View>
      {query.trim() !== '' && (
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsText}>
            Search results for "<Text style={styles.resultsKeyword}>{query}</Text>"
          </Text>
        </View>
      )}
    </View>
  );
});

export default SearchBar;

const styles = StyleSheet.create({
  searchUI: {
    height: hp("6.5%"),
    width: "100%",
    backgroundColor: 'white',
    borderRadius: 30,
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
    paddingHorizontal: wp('4%'),
  },
  iconContainer: {
    marginLeft: wp('2%'),
  },
  searchICON: {
    height: hp("3%"),
    width: wp("3%"),
    resizeMode: 'contain',
    tintColor: Colors.fontsecondary,
  },
  txtUI: {
    color: Colors.fontprimary,
    fontFamily: Fonts.secondary,
    fontSize: hp("1.9%"),
    paddingVertical: 0, // Remove extra padding on Android
    includeFontPadding: false, // Remove font padding on Android
  },
  resultsHeader: {
    width: '100%',
    paddingHorizontal: wp('4%'),
    paddingTop: hp('1%'),
    paddingBottom: hp('0.5%'),
  },
  resultsText: {
    color: Colors.fontsecondary,
    fontFamily: Fonts.secondary,
    fontSize: hp('1.8%'),
    opacity: 0.7,
  },
  resultsKeyword: {
    color: Colors.fontprimary,
    fontFamily: Fonts.primary,
    fontWeight: 'bold',
  }
});
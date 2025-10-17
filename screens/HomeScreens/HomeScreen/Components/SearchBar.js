import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import React, { useState, useEffect } from 'react';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const textArray = ["What would you like to study today?", "Explore new topics!", "Learn something new today!"];

const SearchBar = ({navigation}) => {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentText = textArray[textIndex];
    if (charIndex < currentText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + currentText[charIndex]);
        setCharIndex(charIndex + 1);
      }, 50); // Adjust speed of typing

      return () => clearTimeout(timeout);
    } else {
        setTimeout(() => {
        setDisplayText(""); // Clear text before next cycle
        setCharIndex(0);
        setTextIndex((prevIndex) => (prevIndex + 1) % textArray.length);
      }, 2000); // Delay before restarting typing
    }
  }, [charIndex, textIndex]);

  return (
    <View style={styles.mainUI}>
      <Pressable onPress={()=> navigation.replace("SearchContentsScreen")} style={styles.searchUI}>
        <View>
          <Text style={styles.txtUI}>{displayText}|</Text>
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
    fontSize: wp("3.4%"), // Adjust font size if needed
  }
});

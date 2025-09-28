import { StyleSheet, Text, View, TextInput } from 'react-native'
import React from 'react'
import Fonts from '../../../../themes/font'
import Colors from '../../../../themes/colors'
import { widthPercentageToDP as wp, heightPercentageToDP as hp,} from 'react-native-responsive-screen'

const TextInputFeild = ({ userName, setUserName }) => {
  return (
    <View>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={userName}
          onChangeText={(text) => {
            const cleanedText = text.toLowerCase().replace(/[^a-z0-9_-]/g, '');
            setUserName(cleanedText);
          }}
          maxLength={15}
          autoCapitalize="none"
          placeholder="Enter your username"
          placeholderTextColor={Colors.fontsecondary}
        />
      </View>
    </View>
  )
}

export default TextInputFeild

const styles = StyleSheet.create({
  inputContainer: {
    width: wp('85%'),
    marginBottom: hp('3.5%'),
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.fontprimary,
    height: hp('7.5%'),
    borderRadius: 40,
    paddingHorizontal: 15,
    fontFamily: Fonts.secondary,
    backgroundColor: Colors.bgsecondary,
    fontSize: wp('4.5%'),
    color: Colors.fontprimary,
  },
})
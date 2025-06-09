import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
    Animated,
  } from 'react-native'
  import React from 'react'
  import Fonts from '../../themes/font'
  import Colors from '../../themes/colors'
  import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from 'react-native-responsive-screen'
  
  const Header = ({ navigation }) => {
  
    return (
      <View style={styles.mainBG}>
        <View style={styles.allsections}>
          <View style={styles.sectionOne}>
            <Pressable onPress={() => {
              if (navigation.canGoBack()) {
                navigation.goBack();
              } else {
                navigation.navigate('HomeScreen');
              }}}>
              <Image
                style={styles.iconUI}
                source={require('../../images/arrow-left.png')}
              />
            </Pressable>
            <View>
              <Text style={styles.txtOneUI}>Search Notes</Text>
            </View>
          </View>
        </View>
      </View>
    )
  }
  
  export default Header
  
  const styles = StyleSheet.create({
    iconUI: {
      height: wp('10%'),
      width: wp('10%'),
      tintColor: Colors.fontprimary,
      resizeMode: 'contain',
    },
    txtOneUI: {
      color: Colors.fontprimary,
      fontFamily: Fonts.primary,
      fontSize: wp('5.5%'),
      marginLeft: wp('3%'),
    },
    sectionOne: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
    },
    dropdowniconUI: {
      height: wp('6%'),
      width: wp('6%'),
      tintColor: 'white',
      resizeMode: 'contain',
    },
    allsections: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    mainBG: {
      marginBottom: wp("10%"),
    }
  })  
import React, { useRef } from 'react';
import {
  View,
  Pressable,
  Animated,
  Text,
  ImageBackground,
  Linking,
  StyleSheet,
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp, } from 'react-native-responsive-screen'
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';

const Body3 = ({navigation, data}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
    handlePress();
  };

  const handlePress = () => {
    if (data?.playstore_url) {
      Linking.openURL(data.playstore_url).catch((err) => {
        console.error("Failed to open Play Store:", err);
      });
    } else {
      console.warn("No Play Store URL found");
    }
  };

  const handleRemindMeLater = () => {
    navigation.navigate("Splash", { skipUpdate: true });
  };


  return (
    <View style={styles.buttonContainer}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Animated.View
          style={[styles.button1, { transform: [{ scale: scaleAnim }] }]}
        >
          <ImageBackground
            style={styles.buttonBackground}
            source={require('../../../../assets/images/OtherIcons/update-now.jpg')}
            resizeMode="cover"
          />
        </Animated.View>
      </Pressable>
      {!data.required && <Text style={styles.remindTxt} onPress={handleRemindMeLater}>Remind me later</Text>}
    </View>
  );
};

const styles = StyleSheet.create({

  buttonContainer: {
    marginTop: wp('5%'),
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%', // Ensure this so child can use %
  },
  button1: {
    width: '90%',
    aspectRatio: 6, // Optional: maintains aspect ratio (you can remove this if you want fixed height)
    borderRadius: 15,
    overflow: 'hidden',
  },
  buttonBackground: {
    width: '100%',
    height: '100%',
  },
  remindTxt: {
    fontSize: wp("4.3%"),
    color: Colors.orangespecial,
    fontFamily: Fonts.primary,
    marginTop: wp("1.5%"),
  }
});  

export default Body3;
import React, { useRef } from 'react';
import {
  View,
  Pressable,
  Animated,
  ImageBackground,
  StyleSheet,
  BackHandler, // ✅ Added for exiting app
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const Body3 = () => {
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
  };

  return (
    <View style={styles.buttonContainer}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={() => BackHandler.exitApp()} // ✅ Exit app on press
      >
        <Animated.View
          style={[styles.button1, { transform: [{ scale: scaleAnim }] }]}
        >
          <ImageBackground
            style={styles.buttonBackground}
            source={require('../../../../assets/images/OtherIcons/exit-app.jpg')}
            resizeMode="cover"
          />
        </Animated.View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    marginTop: wp('5%'),
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  button1: {
    width: '90%',
    aspectRatio: 6,
    borderRadius: 15,
    overflow: 'hidden',
  },
  buttonBackground: {
    width: '100%',
    height: '100%',
  },
});

export default Body3;
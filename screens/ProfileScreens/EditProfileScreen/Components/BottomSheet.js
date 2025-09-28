import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Pressable, Dimensions } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';

const BottomSheet = ({ isVisible, closeSheet, handleGenderSelect }) => {
  const screenHeight = Dimensions.get('window').height;
  const translateY = useSharedValue(screenHeight);

  useEffect(() => {
    if (isVisible) {
      translateY.value = withSpring(0, { damping: 15, stiffness: 120 });
    } else {
      translateY.value = withTiming(screenHeight, { duration: 200 });
    }
  }, [isVisible]);

  const dragGesture = Gesture.Pan()
    .onUpdate((e) => {
      if (e.translationY > 0) {
        translateY.value = e.translationY;
      }
    })
    .onEnd((e) => {
      if (e.translationY > 50 || e.velocityY > 500) {
        runOnJS(closeSheet)();
      } else {
        translateY.value = withSpring(0, { damping: 15, stiffness: 120 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  if (!isVisible) return null;

  return (
    <>
      <Pressable style={styles.overlay} onPress={closeSheet} />
      <GestureDetector gesture={dragGesture}>
        <Animated.View style={[styles.bottomSheet, animatedStyle]}>
          <View style={styles.dragHandleContainer}>
            <View style={styles.dragHandle} />
          </View>

          <TouchableOpacity style={styles.option} onPress={() => handleGenderSelect('Male')}>
            <Text style={styles.optionText}>Male</Text>
          </TouchableOpacity>

          <View style={styles.optionDivider} />

          <TouchableOpacity style={styles.option} onPress={() => handleGenderSelect('Female')}>
            <Text style={styles.optionText}>Female</Text>
          </TouchableOpacity>
        </Animated.View>
      </GestureDetector>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    flex: 1,
  },
  bottomSheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: wp('5%'),
    borderTopRightRadius: wp('5%'),
    paddingHorizontal: wp('5%'),
    paddingBottom: hp('5%'),
    paddingTop: hp('2%'),
  },
  dragHandleContainer: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: hp('1%'),
  },
  dragHandle: {
    width: wp('15%'),
    height: hp('0.5%'),
    backgroundColor: '#ccc',
    borderRadius: wp('0.5%'),
  },
  option: {
    paddingVertical: hp('2%'),
    width: '100%',
  },
  optionText: {
    fontSize: wp('4.2%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    textAlign: 'center',
  },
  optionDivider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    width: '100%',
  },
});

export default BottomSheet;

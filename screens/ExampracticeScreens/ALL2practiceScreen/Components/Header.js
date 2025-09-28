import { Image, Pressable, StyleSheet, Text, View, Animated, ToastAndroid } from 'react-native'
import React, {useEffect, useRef, useState } from 'react'
import Fonts from '../../../../themes/font'
import Colors from '../../../../themes/colors'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'

const Header = ({ duration, setTimeTaken, setClicked }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start()
  }

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start()
  }

  const finishPressed = () => {
    global.openConfirmation?.()
    setClicked("Finish");
  }

  const backPressed = () => {
    global.openConfirmation?.()
    setClicked("Back");
  }

  // THIS IS FOR THE TIMER 

  const [secondsLeft, setSecondsLeft] = useState(duration);
  const [isTimeLow, setIsTimeLow] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    setSecondsLeft(duration); // Reset timer if duration changes

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        console.log(prev);

        //TURN RED AFTER 60 sec
        if (prev === 61) setIsTimeLow(true);

        if (prev <= 1) {
          clearInterval(intervalRef.current);
          global.goToResultScreen?.();
          ToastAndroid.show("Time Up!", ToastAndroid.SHORT);
          return 0;
        }
        return prev - 1;
      });
      setTimeTaken((prev) => prev + 1);
    }, 1000);

    global.practiceTimerInterval = intervalRef.current;

    return () => clearInterval(intervalRef.current);
  }, [duration]);

  const formatTime = (totalSeconds) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');

  return hours > 0
    ? `${hours.toString().padStart(2, '0')}:${minutes}:${seconds}`
    : `${minutes}:${seconds}`;
  };

  return (
    <View style={styles.mainBG}>
      <View style={styles.allsections}>
        {/* Back Button and UTME Text */}
        <View style={styles.sectionOne}>
          <Pressable onPress={backPressed}>
            <Image
              style={styles.iconUI}
              source={require('../../../../assets/images/OtherIcons/arrow-left.png')}
            />
          </Pressable>
          <Text style={styles.txtOneUI}>Exam Mode</Text>
        </View>

        {/* Timer + Finish Button */}
        <View style={styles.rightSection}>
          <Text style={[styles.timerText, isTimeLow && { color: 'red' }]}>{formatTime(secondsLeft)}</Text>

          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Pressable
              onPressIn={onPressIn}
              onPressOut={onPressOut}
              onPress={finishPressed}
              style={styles.sectionTwo}
            >
              <Text style={styles.txtTwoUI}>Finish</Text>
            </Pressable>
          </Animated.View>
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTwo: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.orangespecial,
    width: wp('21%'),
    paddingVertical: 2.5,
    borderRadius: 8,
    marginLeft: wp('3%'),
  },
  txtTwoUI: {
    color: 'white',
    fontFamily: Fonts.primary,
    fontSize: wp('3.5%'),
    paddingVertical: 3.5,
  },
  allsections: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timerText: {
    fontSize: wp('4.5%'),
    color: Colors.fontprimary,
    fontFamily: Fonts.primary,
  },
  mainBG: {
    paddingHorizontal: wp('4%'),
  }
})
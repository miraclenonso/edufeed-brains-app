import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  Dimensions,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'

const Calculator = () => {
  const [isVisible, setIsVisible] = useState(false);
  const translateY = useSharedValue(300);

  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const openSheet = () => {
    setIsVisible(true);
    translateY.value = withSpring(0, { damping: 15, stiffness: 150 });
  };

  const closeSheet = () => {
    translateY.value = withTiming(300, { duration: 200 }, () => {
      runOnJS(setIsVisible)(false);
    });
  };

  useEffect(() => {
    global.openCalculator = openSheet;
  }, []);

  const dragGesture = Gesture.Pan()
    .onUpdate((e) => {
      if (e.translationY > 0) {
        translateY.value = e.translationY;
      }
    })
    .onEnd((e) => {
      if (e.translationY > 100) {
        runOnJS(closeSheet)();
      } else {
        translateY.value = withSpring(0, { damping: 15, stiffness: 100 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  const handlePress = (value) => {
    if (value === 'C') {
      setInput('');
      setResult('');
    } else if (value === '=') {
      try {
        setResult(eval(input).toString());
      } catch {
        setResult('Error');
      }
    } else {
      setInput((prev) => prev + value);
    }
  };

  const buttons = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', 'C', '+'],
    ['='],
  ];

  return (
    <>
      {isVisible && (
        <Pressable style={styles.overlay} onPress={closeSheet}>
          <GestureDetector gesture={dragGesture}>
            <Animated.View style={[styles.bottomSheet, animatedStyle]}>
              <View style={styles.dragHandle} />

              <View style={{ width: '100%' }}>
                <View style={styles.displayContainer}>
                  <Text style={styles.inputText}>{input}</Text>
                  <Text style={styles.resultText}>{result}</Text>
                </View>

                {buttons.map((row, rowIndex) => (
                  <View key={rowIndex} style={styles.row}>
                    {row.map((btn) => (
                      <TouchableOpacity
                        key={btn}
                        style={styles.button}
                        onPress={() => handlePress(btn)}
                      >
                        <Text style={styles.buttonText}>{btn}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                ))}
              </View>
            </Animated.View>
          </GestureDetector>
        </Pressable>
      )}
    </>
  );
};

export default Calculator;

const { height } = Dimensions.get('window');
const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  bottomSheet: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 10,
    alignItems: "center",
  },
  dragHandle: {
    width: 50,
    height: 5,
    backgroundColor: "#ccc",
    borderRadius: 5,
    marginBottom: 10,
  },
  displayContainer: {
    marginBottom: 20,
    alignItems: 'flex-end',
    width: '100%',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    minHeight: 60,
  },
  inputText: {
    fontSize: 18,
    color: '#333',
  },
  resultText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  button: {
    backgroundColor: '#f1f1f1',
    padding: 15,
    borderRadius: 10,
    width: wp('19.5%'),
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    color: '#333',
  },
});

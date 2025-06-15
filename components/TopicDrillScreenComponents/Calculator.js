import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  PanResponder,
  StyleSheet,
  Pressable,
  Dimensions,
} from "react-native";

const Calculator = () => {
  const [isVisible, setIsVisible] = useState(false);
  const translateY = useRef(new Animated.Value(300)).current;

  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  // Open Sheet
  const openSheet = () => {
    setIsVisible(true);
    Animated.spring(translateY, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  };

  // Close Sheet
  const closeSheet = () => {
    Animated.timing(translateY, {
      toValue: 300,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setIsVisible(false));
  };

  // Expose to global
  useEffect(() => {
    global.openCalculator = openSheet;
  }, []);

  // PanResponder
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gesture) => {
        const newY = Math.max(0, gesture.dy);
        translateY.setValue(newY);
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dy > 100) {
          closeSheet();
        } else {
          openSheet();
        }
      },
    })
  ).current;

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
          <Animated.View
            {...panResponder.panHandlers}
            style={[styles.bottomSheet, { transform: [{ translateY }] }]}
          >
            <View style={styles.dragHandle} />

            {/* Calculator Logic */}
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
    width: 60,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    color: '#333',
  },
});

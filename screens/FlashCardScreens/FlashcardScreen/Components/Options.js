import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  Dimensions,
  Image,
} from "react-native";
import Colors from "../../../../themes/colors";
import Fonts from "../../../../themes/font";
import { GestureDetector, Gesture } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";

const Options = ({ onReshuffle, onRefresh }) => {
  const [isVisible, setIsVisible] = useState(false);
  const translateY = useSharedValue(300);

  const openSheet = () => {
    setIsVisible(true);
    translateY.value = withSpring(0, { damping: 15, stiffness: 100 });
  };

  const closeSheet = () => {
    translateY.value = withTiming(300, { duration: 200 });
    setTimeout(() => setIsVisible(false), 200);
  };

  useEffect(() => {
    global.openConfirmation = openSheet;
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

  const handleOptionPress = (action) => {
    closeSheet();
    setTimeout(() => {
      if (action === "reshuffle") global.reshuffleCards?.();
      if (action === "refresh") global.reloadCards?.();
    }, 250);
  };

  return (
    <>
      {isVisible && (
        <Pressable style={styles.overlay} onPress={closeSheet}>
          <GestureDetector gesture={dragGesture}>
            <Animated.View style={[styles.bottomSheet, animatedStyle]}>
              <View style={styles.dragHandle} />

              <View style={styles.optionList}>
                <TouchableOpacity
                  style={styles.optionItem}
                  onPress={() => handleOptionPress("reshuffle")}
                >
                  <Image
                    source={require("../../../../assets/images/OtherIcons/doublearrows-icon.png")}
                    style={styles.optionIcon}
                  />
                  <Text style={styles.optionText}>Reshuffle Cards</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.optionItem}
                  onPress={() => handleOptionPress("refresh")}
                >
                  <Image
                    source={require("../../../../assets/images/OtherIcons/refresh-icon2.png")}
                    style={styles.optionIcon}
                  />
                  <Text style={styles.optionText}>Load New Cards</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          </GestureDetector>
        </Pressable>
      )}
    </>
  );
};

export default Options;

const { height } = Dimensions.get("window");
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
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    elevation: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  dragHandle: {
    alignSelf: "center",
    width: 50,
    height: 6,
    backgroundColor: "#ccc",
    borderRadius: 3,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontFamily: Fonts.bold || Fonts.primary,
    color: Colors.fontprimary,
    textAlign: "center",
    marginBottom: 10,
  },
  optionList: {
    marginTop: 10,
  },
  optionItem: {
    backgroundColor: Colors.bgprimary,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ccc",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  optionIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
    tintColor: Colors.fontprimary,
  },
  optionText: {
    fontSize: 16,
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
  },
});

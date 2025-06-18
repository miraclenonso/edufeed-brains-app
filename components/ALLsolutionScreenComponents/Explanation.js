import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  useWindowDimensions,
  ScrollView,
  Pressable,
  Text,
  TouchableOpacity,
} from "react-native";
import RenderHTML from "react-native-render-html";
import Colors from "../../themes/colors";
import Fonts from "../../themes/font";
import { GestureDetector, Gesture } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";

const { height } = Dimensions.get("window");
const MAX_HEIGHT = height * 0.7;

const Explanation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const translateY = useSharedValue(MAX_HEIGHT);
  const { width } = useWindowDimensions();

  const openSheet = () => {
    setIsVisible(true);
    translateY.value = withSpring(0, { damping: 20 });
  };

  const closeSheet = () => {
    translateY.value = withTiming(MAX_HEIGHT, { duration: 200 });
    setTimeout(() => setIsVisible(false), 200);
  };

  useEffect(() => {
    global.openExplanationSheet = openSheet;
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
        translateY.value = withSpring(0, { damping: 20 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  const explanationHTML = {
    html: `
      <div style="text-align: justify;">
        <p><strong>Problem:</strong> What is <span style="color: blue;"><sup>1</sup>&frasl;<sub>2</sub> + <sup>1</sup>&frasl;<sub>3</sub></span>?</p>
        <p>To add fractions with different denominators, we need to find a <strong>common denominator</strong>.</p>
        <p>The denominators are 2 and 3. The <strong>Least Common Denominator (LCD)</strong> of 2 and 3 is 6.</p>
        <p>Convert both fractions to have 6 as the denominator:</p>
        <ul>
          <li><sup>1</sup>&frasl;<sub>2</sub> = <sup>3</sup>&frasl;<sub>6</sub></li>
          <li><sup>1</sup>&frasl;<sub>3</sub> = <sup>2</sup>&frasl;<sub>6</sub></li>
        </ul>
        <p><strong><sup>3</sup>&frasl;<sub>6</sub> + <sup>2</sup>&frasl;<sub>6</sub> = <sup>5</sup>&frasl;<sub>6</sub></strong></p>
        <p>So, the answer is <strong style="color: green;"><sup>5</sup>&frasl;<sub>6</sub></strong>.</p>
      </div>
    `,
  };

  const tagsStyles = {
    body: {
      color: Colors.fontprimary,
      fontSize: 16,
      lineHeight: 26,
      fontFamily: Fonts.primary,
      paddingHorizontal: 4,
    },
    p: {
      marginBottom: 14,
      fontSize: 16,
      lineHeight: 26,
      fontFamily: Fonts.primary,
      backgroundColor: Colors.bgsecondary,
      borderRadius: 5,
      padding: 5,
    },
    strong: {
      fontWeight: "bold",
      color: Colors.fontprimary,
    },
    em: {
      fontStyle: "italic",
      color: Colors.secondaryText || "#555",
    },
    ul: {
      paddingLeft: 18,
      marginBottom: 14,
    },
    li: {
      marginBottom: 8,
      fontSize: 16,
      lineHeight: 26,
      fontFamily: Fonts.primary,
    },
    h2: {
      fontSize: 20,
      lineHeight: 28,
      fontWeight: "bold",
      color: Colors.fontprimary,
      marginTop: 20,
      marginBottom: 10,
    },
    h3: {
      fontSize: 18,
      lineHeight: 26,
      fontWeight: "600",
      color: Colors.fontprimary,
      marginTop: 18,
      marginBottom: 8,
    },
    span: {
      fontFamily: Fonts.primary,
    },
  };

  return (
    <>
      {isVisible && (
        <View style={StyleSheet.absoluteFill}>
          <Pressable style={styles.overlay} onPress={closeSheet} />

          <Animated.View style={[styles.sheet, animatedStyle]}>
            {/* Drag Handle with gesture */}
            <GestureDetector gesture={dragGesture}>
              <View style={styles.dragHandle} />
            </GestureDetector>

            <View style={{ flex: 1 }}>
              <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ paddingBottom: 40 }}
                showsVerticalScrollIndicator
                nestedScrollEnabled
              >
                <RenderHTML
                  contentWidth={width}
                  tagsStyles={tagsStyles}
                  source={explanationHTML}
                />
              </ScrollView>
            </View>
          </Animated.View>
        </View>
      )}
    </>
  );
};

export default Explanation;

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  sheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: MAX_HEIGHT,
    height: MAX_HEIGHT,
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 30,
    paddingTop: 20,
  },
  dragHandle: {
    alignSelf: "center",
    width: 50,
    height: 6,
    backgroundColor: "#ccc",
    borderRadius: 3,
    marginBottom: 20,
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 15,
    zIndex: 10,
  },
  closeText: {
    fontSize: 22,
    color: "#999",
  },
});

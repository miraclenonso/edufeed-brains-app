import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  Pressable,
} from "react-native";
import { WebView } from "react-native-webview";
import { GestureDetector, Gesture } from "react-native-gesture-handler";
import ShimmerLoading from "./ShimmerLoading";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";

const { height } = Dimensions.get("window");
const MAX_HEIGHT = height * 0.7;

const Explanation = ({ questionsList, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isWebViewLoading, setIsWebViewLoading] = useState(true);
  const translateY = useSharedValue(MAX_HEIGHT);

  const openSheet = () => {
    setIsWebViewLoading(true);
    setIsVisible(true);
    translateY.value = withSpring(0, { damping: 20 });
  };

  const closeSheet = () => {
    translateY.value = withTiming(MAX_HEIGHT, { duration: 200 });
    setTimeout(() => setIsVisible(false), 200);
  };

  useEffect(() => {
    global.openExplanationSheet = openSheet;
  }, [index]);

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

  const explanationHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Explanation</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script src="https://polyfill.io/v3/polyfill.min.js?features=es6"></script>
  <script id="MathJax-script" async
    src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>
  <style>
    body {
      font-family: 'Segoe UI', sans-serif;
      background-color: #f9fbfc;
      color: #333;
      padding: 24px;
      line-height: 1.7;
      font-size: 16px;
    }

    h1, h2, h3 {
      color: #E97051;
      font-weight: 600;
    }

    h1 { font-size: 28px; }
    h2 { font-size: 24px; margin-top: 28px; }
    h3 { font-size: 20px; margin-top: 20px; }

    p {
      margin: 16px 0;
      font-size: 16px;
    }

    .math-block {
      background: #eef3fa;
      border-left: 4px solid #E97051;
      padding: 12px 16px;
      margin: 20px 0;
      font-size: 18px;
      overflow-x: auto;
    }

    .note {
      background: #fff8e1;
      border-left: 4px solid #ffc107;
      padding: 10px 14px;
      margin: 20px 0;
      color: #795548;
      font-style: italic;
    }

    pre {
      background: #f4f4f4;
      padding: 10px;
      overflow-x: auto;
      font-size: 15px;
      border-left: 4px solid #2196F3;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 16px;
    }

    .table-container {
      overflow-x: auto;
      width: 100%;
      margin-top: 16px;
    }


    th, td {
      border: 1px solid #ccc;
      padding: 8px;
      text-align: left;
    }

    th {
      background-color: #f0f0f0;
    }

    img {
      max-width: 100%;
      height: auto;
      margin: 16px 0;
    }

    strong {
      color: #000;
    }
  </style>
</head>
<body>
  ${questionsList[index]?.explanation || "<p>No explanation provided.</p>"}
</body>
</html>
`;

  return (
    <>
      {isVisible && (
        <View style={StyleSheet.absoluteFill}>
          <Pressable style={styles.overlay} onPress={closeSheet} />

          <Animated.View style={[styles.sheet, animatedStyle]}>
            <GestureDetector gesture={dragGesture}>
              <View style={styles.dragHandle} />
            </GestureDetector>

            {isWebViewLoading && <ShimmerLoading />}

            <WebView
              originWhitelist={["*"]}
              source={{ html: explanationHTML }}
              style={{ height: isWebViewLoading? 0 : MAX_HEIGHT - 100, marginHorizontal: 20 }}
              onLoadEnd={() => setIsWebViewLoading(false)}
              key={`explanation-${index}`}
              nestedScrollEnabled
              showsVerticalScrollIndicator
              javaScriptEnabled={true}
              domStorageEnabled={true}
            />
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
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: "hidden",
  },
  dragHandle: {
    alignSelf: "center",
    width: 70,
    height: 7,
    backgroundColor: "#ccc",
    borderRadius: 3,
    marginVertical: 12,
  },
});

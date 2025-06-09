import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  Animated,
  PanResponder,
  StyleSheet,
  Dimensions,
  useWindowDimensions,
  ScrollView,
  Pressable,
  TouchableWithoutFeedback,
} from "react-native";
import RenderHTML from "react-native-render-html";
import Colors from "../../themes/colors";
import Fonts from "../../themes/font";

const { height } = Dimensions.get("window");
const MAX_HEIGHT = height * 0.7;

const Explanation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const translateY = useRef(new Animated.Value(MAX_HEIGHT)).current;
  const { width } = useWindowDimensions();

  const openSheet = () => {
    setIsVisible(true);
    Animated.spring(translateY, {
      toValue: 0,
      useNativeDriver: true,
      damping: 20,
    }).start();
  };

  const closeSheet = () => {
    Animated.timing(translateY, {
      toValue: MAX_HEIGHT,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setIsVisible(false));
  };

  useEffect(() => {
    global.openExplanationSheet = openSheet;
  }, []);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gesture) => {
        if (gesture.dy > 0) {
          translateY.setValue(gesture.dy);
        }
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dy > 100) {
          closeSheet();
        } else {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            damping: 20,
          }).start();
        }
      },
    })
  ).current;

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
    `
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
          {/* Tapping the overlay closes the sheet */}
          <Pressable style={styles.overlay} onPress={closeSheet} />

          {/* Touchable content (prevents sheet closing when tapped) */}
          <Animated.View
            style={[styles.sheet, { transform: [{ translateY }] }]}
          >
            {/* Only drag from this handle */}
            <View {...panResponder.panHandlers} style={styles.dragHandle} />

            {/* <Text style={styles.title}>Explanation</Text> */}

            <ScrollView
              style={styles.scrollArea}
              contentContainerStyle={{ paddingBottom: 40 }}
              showsVerticalScrollIndicator={true}
              nestedScrollEnabled
            >
              <RenderHTML
                contentWidth={width}
                tagsStyles={tagsStyles}
                source={explanationHTML}
              />
            </ScrollView>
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
  title: {
    fontSize: 20,
    fontFamily: Fonts.bold || Fonts.primary,
    color: Colors.darkText || "#000",
    marginBottom: 15,
  },
  scrollArea: {
    flexGrow: 1,
  },
});

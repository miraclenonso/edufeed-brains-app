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
import Colors from "../../themes/colors";
import Fonts from "../../themes/font";

const AreYouSure = ({navigation, clicked}) => {
  const [isVisible, setIsVisible] = useState(false);
  const translateY = useRef(new Animated.Value(300)).current;

  const openSheet = () => {
    setIsVisible(true);
    Animated.spring(translateY, {
      toValue: 0,
      damping: 15,
      useNativeDriver: true,
    }).start();
  };

  const closeSheet = (callback) => {
    Animated.timing(translateY, {
      toValue: 300,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      requestAnimationFrame(() => {
        setIsVisible(false);
        callback?.();
      });
    });
  };

  useEffect(() => {
    global.openConfirmation = openSheet;
    return () => {
      global.openConfirmation = null;
    };
  }, []);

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

  const handleYes = () => {
    closeSheet(() => {
      navigation.navigate("ALLresultpreviewScreen");
    });
  };

  const handleNo = () => {
    closeSheet(() => {
      navigation.navigate("TopicDrillPreviewScreen");
    });
  };

  return (
    <>
      {isVisible && (
        <Pressable style={styles.overlay} onPress={() => closeSheet()}>
          <Animated.View
            {...panResponder.panHandlers}
            style={[styles.bottomSheet, { transform: [{ translateY }] }]}
          >
            <View style={styles.dragHandle} />

            <Text style={styles.title}>{clicked == "Finish"? "Submit Answers?" : "Exit Drill?"}</Text>
            <Text style={styles.subtitle}>
              {clicked == "Finish"? "Are you sure you want to submit your answers? You won't be able to change them afterward." : "You haven't finished this topic drill. Going back now will clear your progress. Are you sure you want to exit?"}
            </Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.noButton} onPress={() => closeSheet()}>
                <Text style={styles.noText}>{clicked == "Finish"? "No" : "Stay"}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.yesButton} onPress={clicked == "Finish"? handleYes : handleNo}>
                <Text style={styles.yesText}>{clicked == "Finish"? "Yes, Submit" : "Exit Anyway"}</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </Pressable>
      )}
    </>
  );
};

export default AreYouSure;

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
    padding: 30,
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
  subtitle: {
    fontSize: 15,
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary || "#555",
    textAlign: "center",
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    gap: 12,
  },
  yesButton: {
    backgroundColor: Colors.orangespecial,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    flex: 1,
  },
  noButton: {
    backgroundColor: "#e0e0e0",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    flex: 1,
  },
  yesText: {
    color: "#fff",
    fontFamily: Fonts.bold || Fonts.primary,
    fontSize: 16,
    textAlign: "center",
  },
  noText: {
    color: "#333",
    fontFamily: Fonts.primary,
    fontSize: 16,
    textAlign: "center",
  },
});
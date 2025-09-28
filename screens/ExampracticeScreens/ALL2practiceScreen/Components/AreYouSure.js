import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  Dimensions,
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

const AreYouSure = ({
  navigation,
  clicked,
  scores,
  questionsList,
  questionTimers,
  timeTaken,
  duration,
  selectedOptions,
  selectedSubjects,
}) => {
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
    return () => {
      global.openConfirmation = null;
    };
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


  // ✅ Build per‑subject attempted / skipped when questionsList is an object
const attemptedSkipped = Object.entries(questionsList).map(
  ([subject, questions]) => {
    const userAnswers = selectedOptions?.[subject] || {};        // answers the user picked
    const attempted = questions.filter((_, idx) =>
      userAnswers[idx] !== undefined && userAnswers[idx] !== null
    ).length;

    return {
      subject,
      attempted,
      skipped: questions.length - attempted,
    };
  }
);


useEffect(()=> console.log(attemptedSkipped), [scores]);

  const NextScreen = () => {

    if (global.practiceTimerInterval) {
      clearInterval(global.practiceTimerInterval);
    }

    setTimeout(() => {
      navigation.navigate("ALL2resultpreviewScreen", {
        scores: scores,
        timeTaken: timeTaken,
        attemptedSkipped: attemptedSkipped,
        questionsList: questionsList,
        selectedOptions: selectedOptions,
        timeData: questionTimers,
        selectedSubjects: selectedSubjects,
      });
    }, 100);
  };

  const NextScreen2 = () => {

    if (global.practiceTimerInterval) {
      clearInterval(global.practiceTimerInterval);
    }

    setTimeout(() => {
      navigation.navigate("ALL2resultpreviewScreen", {
        scores: scores,
        timeTaken: duration,
        attemptedSkipped: attemptedSkipped,
        questionsList: questionsList,
        selectedOptions: selectedOptions,
        timeData: questionTimers,
        selectedSubjects: selectedSubjects,
      });
    }, 100);
  };

  useEffect(() => {
    global.goToResultScreen = NextScreen2;
    return () => {
      global.goToResultScreen = null;
    };
  }, [timeTaken]);

  const handleYes = () => {
    closeSheet();
    NextScreen();
  };

  const goBack = () => {
    if (global.practiceTimerInterval) {
      clearInterval(global.practiceTimerInterval);
    }
    navigation.replace("PracticeScreen");
  };

  return (
    <>
      {isVisible && (
        <Pressable style={styles.overlay} onPress={closeSheet}>
          <GestureDetector gesture={dragGesture}>
            <Animated.View style={[styles.bottomSheet, animatedStyle]}>
              <View style={styles.dragHandle} />
              <Text style={styles.title}>
                {clicked === "Finish" ? "Submit Answers?" : "Exit Practice?"}
              </Text>
              <Text style={styles.subtitle}>
                {clicked === "Finish"
                  ? "Are you sure you want to submit your answers? You won’t be able to change them afterward."
                  : "You haven't finished this practice. Going back now will clear your progress. Are you sure you want to exit?"}
              </Text>
              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.noButton} onPress={closeSheet}>
                  <Text style={styles.noText}>
                    {clicked === "Finish" ? "No" : "Stay"}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.yesButton}
                  onPress={clicked === "Finish" ? handleYes : goBack}
                >
                  <Text style={styles.yesText}>
                    {clicked === "Finish" ? "Yes, Submit" : "Exit Anyway"}
                  </Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          </GestureDetector>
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

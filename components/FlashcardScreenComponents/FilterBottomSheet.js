import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  Animated,
  PanResponder,
  StyleSheet,
  Pressable,
  Image,
  ImageBackground,
  ToastAndroid,
} from "react-native";
import Colors from "../../themes/colors";
import Fonts from "../../themes/font";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const FilterBottomSheet = ({
  visible,
  onClose,
  onFilter,  // New prop replaces setFilterClicked
  onOpenModal1,
  onOpenModal2,
  selectedSubject,
  selectedTopic,
}) => {
  const translateY = useRef(new Animated.Value(300)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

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
          handleClose();
        } else {
          openSheet();
        }
      },
    })
  ).current;

  const openSheet = () => {
    Animated.spring(translateY, {
      toValue: 0,
      damping: 15,
      stiffness: 120,
      useNativeDriver: true,
    }).start();
  };

  const handleClose = () => {
    Animated.timing(translateY, {
      toValue: 300,
      duration: 0,
      useNativeDriver: true,
    }).start(() => {
      onClose();
    });
  };

  const handleClick = () => {
    if (!selectedSubject) {
      ToastAndroid.show("Select a subject", ToastAndroid.SHORT);
    } else if (!selectedTopic) {
      ToastAndroid.show("Select a topic", ToastAndroid.SHORT);
    } else {
      onFilter(); 
    }
  };

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    if (visible) {
      openSheet();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <View style={styles.overlay} pointerEvents="box-none">
      <Pressable style={styles.background} onPress={handleClose} />

      <Animated.View
        {...panResponder.panHandlers}
        style={[styles.bottomSheet, { transform: [{ translateY }] }]}
      >
        <View style={styles.dragHandle} />

        <Pressable onPress={onOpenModal1} style={styles.selectContainer}>
          <Text style={styles.txt}>
            {selectedSubject ? selectedSubject : "Select subject"}
          </Text>
          <Image
            style={styles.icon}
            source={require("../../images/down-chevron.png")}
          />
        </Pressable>

        <Pressable
          onPress={() => {
            if (selectedSubject) {
              onOpenModal2();
            } else {
              ToastAndroid.show("Select a subject", ToastAndroid.SHORT);
            }
          }}
          style={styles.selectContainer}
        >
          <Text style={styles.txt}>
            {selectedTopic ? selectedTopic : "Select topic"}
          </Text>
          <Image
            style={styles.icon}
            source={require("../../images/down-chevron.png")}
          />
        </Pressable>

        <View style={styles.buttonContainer}>
          <Pressable
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={handleClick}
          >
            <Animated.View
              style={[styles.button1, { transform: [{ scale: scaleAnim }] }]}
            >
              <ImageBackground
                style={styles.buttonBackground}
                source={require("../../images/Filter-Button.jpg")}
                resizeMode="cover"
              />
            </Animated.View>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
};

export default FilterBottomSheet;

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "flex-end",
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  bottomSheet: {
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
    alignSelf: "center",
    marginBottom: 10,
  },
  icon: {
    width: wp("6.5%"),
    height: hp("6.5%"),
    tintColor: Colors.fontsecondary,
    resizeMode: "contain",
  },
  selectContainer: {
    backgroundColor: Colors.bgsecondary,
    flexDirection: "row",
    alignItems: "center",
    width: wp("85%"),
    height: hp("7.5%"),
    borderRadius: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    marginBottom: hp("3.5%"),
    justifyContent: "space-between",
  },
  txt: {
    fontFamily: Fonts.secondary,
    fontSize: wp("4.5%"),
    color: Colors.fontsecondary,
  },
  buttonContainer: {
    marginTop: hp("1%"),
    alignItems: "center",
  },
  button1: {
    width: wp("85%"),
    height: hp("7.5%"),
    borderRadius: 15,
    overflow: "hidden",
  },
  buttonBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
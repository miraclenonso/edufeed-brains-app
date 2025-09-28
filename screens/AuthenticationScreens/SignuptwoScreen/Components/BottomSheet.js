import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';

const BottomSheet = ({ isVisible, closeSheet, currentVal, setGrade, setLevel, setDepartment, setExamPrep, setInstitution, setCourse, setGender, setCurrentVal }) => {
  const translateY = useSharedValue(500);

  useEffect(() => {
    if (isVisible) {
      translateY.value = withSpring(0, { damping: 15, stiffness: 100 });
    } else {
      translateY.value = withTiming(500, { duration: 200 });
    }
  }, [isVisible]);

  // Gesture for drag-down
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

  if (!isVisible) return null;

  return (
    <Pressable 
      style={[StyleSheet.absoluteFill, styles.overlay]} 
      onPress={closeSheet}
    >
      <GestureDetector gesture={dragGesture}>
        <Animated.View
          style={[styles.bottomSheet, animatedStyle]}
        >
          {/* Drag Handle */}
          <View style={styles.dragHandle} />

          {/* Options */}
          {currentVal == "gender" && (
            <>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setGender("Male");}}>
                <Text style={styles.optionText}>Male</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setGender("Female");}}>
                <Text style={styles.optionText}>Female</Text>
              </TouchableOpacity>
            </>
          )}

          {currentVal == "exampreparation" && (
            <>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setExamPrep("UTME");}}>
                <Text style={styles.optionText}>UTME</Text>
              </TouchableOpacity>
              {/*<TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setExamPrep("Post-UTME");}}>
                <Text style={styles.optionText}>Post-UTME</Text>
              </TouchableOpacity>*/}
            </>
          )}

          {currentVal == "level1" && (
            <>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("100 L");}}>
                <Text style={styles.optionText}>100 L</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("200 L");}}>
                <Text style={styles.optionText}>200 L</Text>
              </TouchableOpacity>
            </>
          )}

          {currentVal == "level2" && (
            <>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("SS1");}}>
                <Text style={styles.optionText}>SS 1</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("SS 2");}}>
                <Text style={styles.optionText}>SS 2</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("SS 3");}}>
                <Text style={styles.optionText}>SS 3</Text>
              </TouchableOpacity>
            </>
          )}

          {currentVal == "level3" && (
            <>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("JSS 1");}}>
                <Text style={styles.optionText}>JSS 1</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("JSS 2");}}>
                <Text style={styles.optionText}>JSS 2</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("JSS 3");}}>
                <Text style={styles.optionText}>JSS 3</Text>
              </TouchableOpacity>
            </>
          )}

          {currentVal == "level4" && (
            <>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("Basic 1");}}>
                <Text style={styles.optionText}>Basic 1</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("Basic 2");}}>
                <Text style={styles.optionText}>Basic 2</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("Basic 3");}}>
                <Text style={styles.optionText}>Basic 3</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("Basic 4");}}>
                <Text style={styles.optionText}>Basic 4</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setLevel("Basic 5");}}>
                <Text style={styles.optionText}>Basic 5</Text>
              </TouchableOpacity>
            </>
          )}

          {currentVal == "institution" && (
            <>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setInstitution("Lagos State University - LASU");}}>
                <Text style={styles.optionText}>Lagos State University - LASU</Text>
              </TouchableOpacity>
            </>
          )}

          {currentVal == "course" && (
            <>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setCourse("Computer Science");}}>
                <Text style={styles.optionText}>Computer Science</Text>
              </TouchableOpacity>
            </>
          )}

          {currentVal == "department" && (
            <>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setDepartment("Science");}}>
                <Text style={styles.optionText}>Science</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setDepartment("Arts");}}>
                <Text style={styles.optionText}>Arts</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setDepartment("Commercial");}}>
                <Text style={styles.optionText}>Commercial</Text>
              </TouchableOpacity>
            </>
          )}

          {currentVal == "grade" && (
            <>
              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setTimeout(()=>{setCurrentVal("exampreparation"); setExamPrep("Select exam"); setDepartment("Select your department"); setLevel("Select your level"); setGrade("Exam Preparation"); setInstitution("Select your institution"); setCourse("Select your course");},300)}}>
                <Text style={styles.optionText}>Exam Preparation</Text>
              </TouchableOpacity>
              {/*<TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setTimeout(()=>{setCurrentVal("level1"); setExamPrep("Select exam"); setDepartment("Select your department"); setLevel("Select your level"); setGrade("Higher Institution"); setInstitution("Select your institution"); setCourse("Select your course");},300)}}>
                <Text style={styles.optionText}>Higher Institution</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setTimeout(()=>{setCurrentVal("level2"); setExamPrep("Select exam"); setDepartment("Select your department"); setLevel("Select your level"); setGrade("Senior Secondary"); setInstitution("Select your institution"); setCourse("Select your course");},300)}}>
                <Text style={styles.optionText}>Senior Secondary</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setTimeout(()=>{setCurrentVal("level3"); setExamPrep("Select exam"); setDepartment("Select your department"); setLevel("Select your level"); setGrade("Junior Secondary"); setInstitution("Select your institution"); setCourse("Select your course");},300)}}>
                <Text style={styles.optionText}>Junior Secondary</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.option} onPress={()=>{closeSheet(); setTimeout(()=>{setCurrentVal("level4"); setExamPrep("Select exam"); setDepartment("Select your department"); setLevel("Select your level"); setGrade("Primary"); setInstitution("Select your institution"); setCourse("Select your course");},300)}}>
                <Text style={styles.optionText}>Primary</Text>
              </TouchableOpacity>*/}
            </>
          )}
        </Animated.View>
      </GestureDetector>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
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
    alignSelf: "center",
    marginBottom: 10,
  },
  option: {
    paddingVertical: 15,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    width: "100%",
  },
  optionText: {
    fontSize: 16,
    color: Colors.fontprimary,
    fontFamily: Fonts.secondary,
  },
});

export default BottomSheet;

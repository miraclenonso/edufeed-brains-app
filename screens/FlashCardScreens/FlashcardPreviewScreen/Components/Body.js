import { StyleSheet, Text, View, Pressable, Image, Animated, TouchableOpacity, FlatList } from 'react-native';
import React, { useState, useRef } from 'react';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import Modal from 'react-native-modal';
import {
  utmeSubjects,
  utmeTopicsBySubject,
  utmeQuestionCategories
} from '../../../../utils/FlashCards/flashcardDataUTME';
import {
  handleConfirmSubject,
  handleConfirmTopic,
  handleConfirmQuestion
} from '../../../../utils/FlashCards/flashcardHandlers';

const Body = ({ 
  navigation, 
  subject, 
  setSubject, 
  topic, 
  setTopic, 
  question, 
  setQuestion,
  selectedSubject, 
  setSelectedSubject,
  isModalVisibleTopic, 
  setModalVisibleTopic
}) => {
  const utmetopics = utmeTopicsBySubject[subject] || utmeTopicsBySubject.default;

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const subjectTableMap = {
    "English Language": "flashcards_utme_english_language",
    "Mathematics": "flashcards_utme_mathematics",
    "Biology": "flashcards_utme_biology",
    "Chemistry": "flashcards_utme_chemistry",
    "Physics": "flashcards_utme_physics",
    "Literature in English": "flashcards_utme_literature",
    "Government": "flashcards_utme_government",
    "CRS": "flashcards_utme_crs",
    "IRS": "flashcards_utme_irs",
    "Commerce": "flashcards_utme_commerce",
    "Accounting": "flashcards_utme_accounting",
    "Economics": "flashcards_utme_economics",
    "Geography": "flashcards_utme_geography",
    "Agricultural Science": "flashcards_utme_agriculture",
  };

  const nextScreen = () => {
    const tableName = subjectTableMap[subject];
    navigation.navigate("FlashcardScreen", {
      tableName,
      subject,
      topic,
      questionCount: question,
    });
  };

  const [isModalVisibleSubject, setModalVisibleSubject] = useState(false);
  const [isModalVisibleQuestion, setModalVisibleQuestion] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Separation of mixtures and purification of chemical substances");
  const [topicLabel, setTopicLabel ] = useState("Separation of mixtures and purification of chemical substances");
  const [selectedQuestion, setSelectedQuestion] = useState("20");

  return (
    <View style={{ width: '100%' }}>
      <View>
        <Text style={styles.titleTXT}>Select Subject</Text>
        <Pressable onPress={() => setModalVisibleSubject(true)} style={styles.selectContainer}>
          <View><Text style={styles.txt}>{subject}</Text></View>
          <View><Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')} /></View>
        </Pressable>
      </View>

      <View>
        <Text style={styles.titleTXT}>Select Topic</Text>
        <Pressable onPress={() => setModalVisibleTopic(true)} style={styles.selectContainer}>
          <View><Text numberOfLines={1} ellipsizeMode="tail" style={styles.txt}>{topic}</Text></View>
          <View><Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')} /></View>
        </Pressable>
      </View>

      <View>
        <Text style={styles.titleTXT}>Select Question</Text>
        <Pressable onPress={() => setModalVisibleQuestion(true)} style={styles.selectContainer}>
          <View><Text style={styles.txt}>{question}</Text></View>
          <View><Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')} /></View>
        </Pressable>
      </View>

      {/* Subject Modal */}
      <View style={styles.container}>
        <Modal
          isVisible={isModalVisibleSubject}
          onBackdropPress={() => setModalVisibleSubject(false)}
          backdropColor="#000"
          backdropOpacity={0.4}
          animationIn="zoomIn"
          animationOut="zoomOut"
          style={styles.modal}
        >
          <View style={styles.popupBox}>
            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisibleSubject(false)}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.popupTitle}>Select Subject</Text>
            <FlatList
              data={utmeSubjects}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => {
                const isSelected = selectedSubject === item.id;
                return (
                  <TouchableOpacity
                    style={[styles.categoryItem, isSelected && styles.categorySelected]}
                    onPress={() => setSelectedSubject(item.id)}
                  >
                    <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
            <TouchableOpacity
              style={[styles.confirmButton, !selectedSubject && { opacity: 0.5 }]}
              disabled={!selectedSubject}
              onPress={() =>
                handleConfirmSubject({
                  selectedSubject,
                  setSubject,
                  setModalVisibleSubject,
                  setTopic,
                  setSelectedTopic,
                  topicMap: utmeTopicsBySubject,
                })
              }
            >
              <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      </View>

      {/* Topic Modal */}
      <View style={styles.container}>
        <Modal
          isVisible={isModalVisibleTopic}
          onBackdropPress={() => setModalVisibleTopic(false)}
          backdropColor="#000"
          backdropOpacity={0.4}
          animationIn="zoomIn"
          animationOut="zoomOut"
          style={styles.modal}
        >
          <View style={styles.popupBox}>
            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisibleTopic(false)}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.popupTitle}>Select Topic</Text>
            <FlatList
              data={utmetopics}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => {
                const isSelected = selectedTopic === item.id;
                return (
                  <TouchableOpacity
                    style={[styles.categoryItem, isSelected && styles.categorySelected]}
                    onPress={() => setSelectedTopic(item.id)}
                  >
                    <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
            <TouchableOpacity
              style={[styles.confirmButton, !selectedTopic && { opacity: 0.5 }]}
              disabled={!selectedTopic}
              onPress={() =>
                handleConfirmTopic({
                  selectedTopic,
                  setTopic,
                  setModalVisibleTopic,
                })
              }
            >
              <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      </View>

      {/* Question Modal */}
      <View style={styles.container}>
        <Modal
          isVisible={isModalVisibleQuestion}
          onBackdropPress={() => setModalVisibleQuestion(false)}
          backdropColor="#000"
          backdropOpacity={0.4}
          animationIn="zoomIn"
          animationOut="zoomOut"
          style={styles.modal}
        >
          <View style={styles.popupBox}>
            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisibleQuestion(false)}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.popupTitle}>Select Question</Text>
            <FlatList
              data={utmeQuestionCategories}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => {
                const isSelected = selectedQuestion === item.id;
                return (
                  <TouchableOpacity
                    style={[styles.categoryItem, isSelected && styles.categorySelected]}
                    onPress={() => setSelectedQuestion(item.id)}
                  >
                    <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
            <TouchableOpacity
              style={[styles.confirmButton, !selectedQuestion && { opacity: 0.5 }]}
              disabled={!selectedQuestion}
              onPress={() =>
                handleConfirmQuestion({
                  selectedQuestion,
                  setQuestion,
                  setModalVisibleQuestion,
                })
              }
            >
              <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      </View>

      <View style={styles.buttonContainer}>
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Pressable
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            onPress={nextScreen}
            style={styles.nextBtn}
          >
            <Text style={styles.nextText}>NEXT</Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
};

export default Body;

const styles = StyleSheet.create({
  icon: {
    width: wp('6.5%'),
    height: hp('6.5%'),
    tintColor: Colors.fontprimary,
    resizeMode: 'contain',
  },
  selectContainer: {
    backgroundColor: Colors.bgprimary,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    height: hp('7.2%'),
    borderRadius: 15,
    paddingHorizontal: 15,
    borderWidth: 1.5,
    borderColor: '#CDCDCD',
    marginBottom: hp('3.5%'),
    justifyContent: 'space-between',
    marginHorizontal: wp("2%"),
  },
  txt: {
    fontFamily: Fonts.secondary,
    fontSize: wp('4.5%'),
    color: Colors.fontprimary,
    width: wp("65"),
  },
  titleTXT: {
    fontFamily: Fonts.primary,
    fontSize: wp('4%'),
    color: '#334858',
    opacity: 0.95,
    marginBottom: wp('3%'),
    paddingHorizontal: wp("1%"),
  },
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0,
  },
  popupBox: {
    backgroundColor: Colors.bgsecondary,
    padding: 20,
    borderRadius: 20,
    width: '80%',
    maxHeight: '60%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    position: 'relative',
  },
  popupTitle: {
    fontSize: 18,
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
    marginBottom: 12,
    textAlign: 'center',
  },
  categoryItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: Colors.bgprimary,
    marginBottom: 8,
  },
  categorySelected: {
    backgroundColor: Colors.fontprimary,
  },
  categoryText: {
    fontSize: 15,
    color: Colors.fontprimary,
    fontFamily: Fonts.secondary,
  },
  categoryTextSelected: {
    color: '#fff',
    fontFamily: Fonts.primary,
  },
  confirmButton: {
    marginTop: 14,
    backgroundColor: Colors.fontprimary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: Fonts.primary,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 12,
    padding: 5,
    zIndex: 2,
  },
  closeButtonText: {
    fontSize: 20,
    color: Colors.fontsecondary,
    fontFamily: Fonts.secondary,
  },
  buttonContainer: {
    alignItems: 'flex-start',
    marginBottom: '25%',
    marginHorizontal: wp("2%"),
    marginTop: wp("3%"),
  },
  nextBtn: {
    backgroundColor: Colors.orangespecial,
    justifyContent: "center",
    alignItems: "center",
    width: wp('30%'),
    padding: 10,
    borderRadius: 7,
  },
  nextText: {
    color: Colors.bgsecondary,
    fontFamily: Fonts.primary,
  },
});
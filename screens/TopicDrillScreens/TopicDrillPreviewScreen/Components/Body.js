import { StyleSheet, Text, View, Pressable, Image, Animated, TouchableOpacity, FlatList } from 'react-native'
import React, { useState, useRef } from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import Modal from 'react-native-modal'

const Body = ({navigation, subject, setSubject, topic, setTopic, question, setQuestion}) => {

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

      const nextScreen = () => {
        navigation.navigate("PreparingDrillQuestionsScreen", {
          subject: subject,
          topic: topic,
          question: question,
        });
      }

    const utmesubjects = [
        { id: 'English Language', label: 'English Language' },
        { id: 'Mathematics', label: 'Mathematics' },
        { id: 'Biology', label: 'Biology' },
        { id: 'Chemistry', label: 'Chemistry' },
        { id: 'Physics', label: 'Physics' },
        { id: 'Literature in English', label: 'Literature in English' },
        { id: 'Government', label: 'Government' },
        { id: 'CRS', label: 'CRS' },
        { id: 'IRS', label: 'IRS' },
        { id: 'Commerce', label: 'Commerce' },
        { id: 'Accounting', label: 'Accounting' },
        { id: 'Economics', label: 'Economics' },
        { id: 'Geography', label: 'Geography' },
        { id: 'Agricultural Science', label: 'Agricultural Science' },
    ];  

    let utmetopics = [];

    if (subject === "English Language") {
        utmetopics = [
            { id: 'Comprehension', label: 'Comprehension' },
            { id: 'Lexis and Structure', label: 'Lexis and Structure' },
            { id: 'Oral English', label: 'Oral English' },
            { id: 'Cloze Passage', label: 'Cloze Passage' },
        ];
    } else if (subject === "Chemistry") {
        utmetopics = [
            { id: 'Atomic Structure', label: 'Atomic Structure' },
            { id: 'Periodic Table', label: 'Periodic Table' },
            { id: 'Chemical Bonding', label: 'Chemical Bonding' },
            { id: 'Organic Chemistry', label: 'Organic Chemistry' },
        ];
    } else if (subject === "Biology") {
        utmetopics = [
            { id: 'Cell Structure', label: 'Cell Structure' },
            { id: 'Reproduction', label: 'Reproduction' },
            { id: 'Ecology', label: 'Ecology' },
            { id: 'Evolution', label: 'Evolution' },
        ];
    } else if (subject === "Mathematics") {
        utmetopics = [
            { id: 'Algebra', label: 'Algebra' },
            { id: 'Geometry', label: 'Geometry' },
            { id: 'Statistics', label: 'Statistics' },
            { id: 'Trigonometry', label: 'Trigonometry' },
        ];
    } else {
        utmetopics = [
            { id: 'General Topic 1', label: 'General Topic 1' },
            { id: 'General Topic 2', label: 'General Topic 2' },
        ];
    }

    const questioncategories = [
      { id: '5', label: '5' },
      { id: '10', label: '10' },
      { id: '15', label: '15' },
      { id: '20', label: '20' },
    ]

    const [isModalVisibleSubject, setModalVisibleSubject] = useState(false);
    const [isModalVisibleTopic, setModalVisibleTopic] = useState(false);
    const [isModalVisibleQuestion, setModalVisibleQuestion] = useState(false);
    const [selectedSubject, setSelectedSubject] = useState("English Language");
    const [selectedTopic, setSelectedTopic] = useState("Comprehension");
    const [selectedQuestion, setSelectedQuestion] = useState("20");

    const handleConfirmSubject = () => {
        setSubject(selectedSubject);
        setModalVisibleSubject(false);

        // Determine topic list based on selectedSubject
        let newTopics = [];
        if (selectedSubject === "English Language") {
            newTopics = [
                { id: 'Comprehension', label: 'Comprehension' },
                { id: 'Lexis and Structure', label: 'Lexis and Structure' },
                { id: 'Oral English', label: 'Oral English' },
                { id: 'Summary', label: 'Summary' },
            ];
        } else if (selectedSubject === "Chemistry") {
            newTopics = [
                { id: 'Atomic Structure', label: 'Atomic Structure' },
                { id: 'Periodic Table', label: 'Periodic Table' },
                { id: 'Chemical Bonding', label: 'Chemical Bonding' },
                { id: 'Organic Chemistry', label: 'Organic Chemistry' },
            ];
        } else if (selectedSubject === "Biology") {
            newTopics = [
                { id: 'Cell Structure', label: 'Cell Structure' },
                { id: 'Reproduction', label: 'Reproduction' },
                { id: 'Ecology', label: 'Ecology' },
                { id: 'Evolution', label: 'Evolution' },
            ];
        } else if (selectedSubject === "Mathematics") {
            newTopics = [
                { id: 'Algebra', label: 'Algebra' },
                { id: 'Geometry', label: 'Geometry' },
                { id: 'Statistics', label: 'Statistics' },
                { id: 'Trigonometry', label: 'Trigonometry' },
            ];
        } else {
            newTopics = [
                { id: 'General Topic 1', label: 'General Topic 1' },
                { id: 'General Topic 2', label: 'General Topic 2' },
            ];
        }

        const firstTopic = newTopics[0]?.id || "";
        setTopic(firstTopic);
        setSelectedTopic(firstTopic);
    }

    const handleConfirmTopic = () => {
        setTopic(selectedTopic);
        setModalVisibleTopic(false);
    }

    const handleConfirmQuestion = () => {
      setQuestion(selectedQuestion);
      setModalVisibleQuestion(false);
    }

    return (
        <View style={{width: '100%'}}>
            <View>
              <Text style={styles.titleTXT}>Select Subject</Text>
              <Pressable onPress={()=> setModalVisibleSubject(true)} style={styles.selectContainer}>
                <View>
                  <Text style={styles.txt}>{subject}</Text></View>
                <View>
                  <Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')}/></View>
              </Pressable>
            </View>

            <View>
              <Text style={styles.titleTXT}>Select Topic</Text>
              <Pressable onPress={()=> setModalVisibleTopic(true)} style={styles.selectContainer}>
                <View>
                  <Text style={styles.txt}>{topic}</Text></View>
                <View>
                  <Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')}/></View>
              </Pressable>
            </View>

            <View>
              <Text style={styles.titleTXT}>Select Question</Text>
              <Pressable onPress={()=> setModalVisibleQuestion(true)} style={styles.selectContainer}>
                <View>
                  <Text style={styles.txt}>{question}</Text>
                </View>
                <View>
                  <Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')}/>
                </View>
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
                            data={utmesubjects}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => {
                                const isSelected = selectedSubject === item.id
                                return (
                                    <TouchableOpacity
                                        style={[styles.categoryItem, isSelected && styles.categorySelected]}
                                        onPress={() => setSelectedSubject(item.id)}
                                    >
                                        <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>
                                            {item.label}
                                        </Text>
                                    </TouchableOpacity>
                                )
                            }}
                        />
                        <TouchableOpacity
                            style={[styles.confirmButton, !selectedSubject && { opacity: 0.5 }]}
                            disabled={!selectedSubject}
                            onPress={handleConfirmSubject}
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
                                const isSelected = selectedTopic === item.id
                                return (
                                    <TouchableOpacity
                                        style={[styles.categoryItem, isSelected && styles.categorySelected]}
                                        onPress={() => setSelectedTopic(item.id)}
                                    >
                                        <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>
                                            {item.label}
                                        </Text>
                                    </TouchableOpacity>
                                )
                            }}
                        />
                        <TouchableOpacity
                            style={[styles.confirmButton, !selectedTopic && { opacity: 0.5 }]}
                            disabled={!selectedTopic}
                            onPress={handleConfirmTopic}
                        >
                            <Text style={styles.confirmButtonText}>Confirm</Text>
                        </TouchableOpacity>
                    </View>
                </Modal>
            </View>
            
      {/* FOR THE QUESTION MODAL */}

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
             {/* Close Button */}
             <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisibleQuestion(false)}
             >
               <Text style={styles.closeButtonText}>✕</Text>
             </TouchableOpacity>
      
             <Text style={styles.popupTitle}>Select Question</Text>
      
             <FlatList
               data={questioncategories}
               keyExtractor={(item) => item.id}
               renderItem={({ item }) => {
                const isSelected = selectedQuestion === item.id
                 return (
                  <TouchableOpacity
                    style={[
                      styles.categoryItem,
                      isSelected && styles.categorySelected,
                    ]}
                    onPress={() => setSelectedQuestion(item.id)}
                   >
                     <Text
                      style={[
                        styles.categoryText,
                        isSelected && styles.categoryTextSelected,
                       ]}
                     >
                       {item.label}
                     </Text>
                  </TouchableOpacity>
                 )
               }}
            />
      
             <TouchableOpacity
              style={[
                styles.confirmButton,
                !selectedQuestion && { opacity: 0.5 },
              ]}
               disabled={!selectedQuestion}
               onPress={handleConfirmQuestion}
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
                <Text style={styles.nextText}>START</Text>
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
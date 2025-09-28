import { StyleSheet, Text, View, Pressable, Image, TouchableOpacity, FlatList } from 'react-native'
import React, { useState } from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import Modal from 'react-native-modal'

const modecategories = [
  { id: 'Practice Mode', label: 'Practice Mode' },
  { id: 'Exam Mode', label: 'Exam Mode' },
]

const timecategories = [
  { id: '10 min', label: '10 min' },
  { id: '20 min', label: '20 min' },
  { id: '30 min', label: '30 min' },
  { id: '40 min', label: '40 min' },
]

const questioncategories = [
  { id: '10', label: '10' },
  { id: '20', label: '20' },
  { id: '30', label: '30' },
  { id: '40', label: '40' },
]

const HI1 = ({mode, setMode, time, setTime, question, setQuestion}) => {

  const [isModalVisibleMode, setModalVisibleMode] = useState(false);
  const [isModalVisibleTime, setModalVisibleTime] = useState(false);
  const [isModalVisibleQuestion, setModalVisibleQuestion] = useState(false);
  const [selectedMode, setSelectedMode] = useState("Practice Mode");
  const [selectedTime, setSelectedTime] = useState("40 min");
  const [selectedQuestion, setSelectedQuestion] = useState("40");

  const handleConfirmMode = () => {
    setMode(selectedMode);
    setModalVisibleMode(false);
  }
  
  const handleConfirmTime = () => {
    setTime(selectedTime);
    setModalVisibleTime(false);
  }

  const handleConfirmQuestion = () => {
    setQuestion(selectedQuestion);
    setModalVisibleQuestion(false);
  }

  return (
    <View style={{width: '100%', marginTop: wp("5%")}}>
      <View style={{ alignItems: 'left', marginBottom: wp('3%') }}>
        <Text style={[styles.titleTXT, {}]}>LASU - CSC - 100L - 1st Semester </Text>
      </View>

      <View>
        <Text style={styles.titleTXT}>Select Mode</Text>
        <Pressable onPress={()=> setModalVisibleMode(true)} style={styles.selectContainer}>
          <View>
            <Text style={styles.txt}>{mode}</Text>
          </View>
          <View>
            <Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')}/>
          </View>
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

      {mode == "Exam Mode" && (
        <>
        <View>
          <Text style={styles.titleTXT}>Select Time</Text>
          <Pressable onPress={()=> setModalVisibleTime(true)} style={styles.selectContainer}>
            <View>
              <Text style={styles.txt}>{time}</Text>
            </View>
            <View>
              <Image style={styles.icon} source={require('../../../../assets/images/OtherIcons/down-chevron.png')}/>
            </View>
          </Pressable>
        </View>
        </>
      )}

      {/* FOR THE MODE MODAL */}

      <View style={styles.container}>
        <Modal
          isVisible={isModalVisibleMode}
          onBackdropPress={() => setModalVisibleMode(false)}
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
              onPress={() => setModalVisibleMode(false)}
             >
               <Text style={styles.closeButtonText}>✕</Text>
             </TouchableOpacity>
      
             <Text style={styles.popupTitle}>Select Mode</Text>
      
             <FlatList
               data={modecategories}
               keyExtractor={(item) => item.id}
               renderItem={({ item }) => {
                const isSelected = selectedMode === item.id
                 return (
                  <TouchableOpacity
                    style={[
                      styles.categoryItem,
                      isSelected && styles.categorySelected,
                    ]}
                    onPress={() => setSelectedMode(item.id)}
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
                !selectedMode && { opacity: 0.5 },
              ]}
               disabled={!selectedMode}
               onPress={handleConfirmMode}
             >
              <Text style={styles.confirmButtonText}>Confirm</Text>
             </TouchableOpacity>
           </View>
         </Modal>
      </View>

      {/* FOR THE TIME MODAL */}

      <View style={styles.container}>
        <Modal
          isVisible={isModalVisibleTime}
          onBackdropPress={() => setModalVisibleTime(false)}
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
              onPress={() => setModalVisibleTime(false)}
             >
               <Text style={styles.closeButtonText}>✕</Text>
             </TouchableOpacity>
      
             <Text style={styles.popupTitle}>Select Time</Text>
      
             <FlatList
               data={timecategories}
               keyExtractor={(item) => item.id}
               renderItem={({ item }) => {
                const isSelected = selectedTime === item.id
                 return (
                  <TouchableOpacity
                    style={[
                      styles.categoryItem,
                      isSelected && styles.categorySelected,
                    ]}
                    onPress={() => setSelectedTime(item.id)}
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
                !selectedMode && { opacity: 0.5 },
              ]}
               disabled={!selectedTime}
               onPress={handleConfirmTime}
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
                !selectedMode && { opacity: 0.5 },
              ]}
               disabled={!selectedQuestion}
               onPress={handleConfirmQuestion}
             >
              <Text style={styles.confirmButtonText}>Confirm</Text>
             </TouchableOpacity>
           </View>
         </Modal>
      </View>

    </View>
  )
}

export default HI1;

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
})
import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Modal from 'react-native-modal'
import Colors from '../../../../themes/colors'
import Fonts from '../../../../themes/font'

const ModalInfo = ({ isVisible, onClose, Subject }) => {
  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      backdropColor="#000"
      backdropOpacity={0.4}
      animationIn="zoomIn"
      animationOut="zoomOut"
      style={styles.modal}
    >
      <View style={styles.popupBox}>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>

        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.popupTitle}>💡 What is the JAMB Syllabus?</Text>
          <Text style={styles.paragraph}>
            The JAMB syllabus is an official guide provided by the Joint Admissions and Matriculation Board (JAMB). 
            It tells you exactly what to study in preparation for the Unified Tertiary Matriculation Examination (UTME).
          </Text>

          <Text style={styles.bullet}>📌 The topics you’re expected to cover in each subject.</Text>
          <Text style={styles.bullet}>📌 The learning objectives you should achieve after each topic.</Text>
          <Text style={styles.bullet}>📌 The recommended textbooks to use for effective preparation.</Text>

          <Text style={styles.paragraph}>
            The syllabus is very important because it is the only content JAMB sets questions from. 
          </Text>

          <Text style={styles.popupTitle}>📝 Why is it important?</Text>
          <Text style={styles.bullet}>🎯 It helps you focus on what JAMB will test.</Text>
          <Text style={styles.bullet}>📚 It allows you to plan your reading and revision efficiently.</Text>
          <Text style={styles.bullet}>🧠 It prevents wasting time on topics outside the exam scope.</Text>

          <Text style={styles.paragraph}>
            So as a UTME student preparing for {Subject}  — this JAMB syllabus is your official roadmap.
          {Subject === 'English' ? (
              <>
                {' '}In English, you will answer <Text style={{ fontWeight: 'bold' }}>60 questions</Text> with a special structure explained below.
              </>
            ) : (
              <>
                {' '}For {Subject}, you will answer <Text style={{ fontWeight: 'bold' }}>40 questions</Text> strictly from the syllabus.
              </>
            )}
          </Text>

          {Subject === 'English' && (
            <>
              <Text style={styles.popupTitle}>📖 The Structure of the English Exam</Text>

              <Text style={styles.paragraph}>
                The Use of English exam contains 60 questions, divided into three main sections:
              </Text>

              <Text style={styles.bullet}>🔹 <Text style={{ fontWeight: 'bold' }}>SECTION A: Comprehension/Summary</Text></Text>
              <Text style={styles.bullet}>   (a) 1 comprehension passage – 5 questions</Text>
              <Text style={styles.bullet}>   (b) 1 cloze passage – 10 questions</Text>
              <Text style={styles.bullet}>   (c) 1 reading text – 10 questions</Text>

              <Text style={styles.bullet}>🔹 <Text style={{ fontWeight: 'bold' }}>SECTION B: Lexis and Structure</Text></Text>
              <Text style={styles.bullet}>   (a) Sentence interpretation – 5 questions</Text>
              <Text style={styles.bullet}>   (b) Antonyms – 5 questions</Text>
              <Text style={styles.bullet}>   (c) Synonyms – 5 questions</Text>
              <Text style={styles.bullet}>   (d) Sentence completion – 10 questions</Text>

              <Text style={styles.bullet}>🔹 <Text style={{ fontWeight: 'bold' }}>SECTION C: Oral Forms</Text></Text>
              <Text style={styles.bullet}>   10 questions</Text>

              <Text style={styles.paragraph}>
                ✅ Total: <Text style={{ fontWeight: 'bold' }}>60 questions</Text>
              </Text>
            </>
          )}
        </ScrollView>
      </View>
    </Modal>
  )
}

export default ModalInfo

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
  },
  popupBox: {
    backgroundColor: Colors.bgsecondary,
    padding: 20,
    borderRadius: 20,
    width: '85%',
    maxHeight: '75%',
    position: 'relative',
  },
  popupTitle: {
    fontSize: 17,
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
    color: Colors.fontsecondary,
    fontFamily: Fonts.secondary,
    marginBottom: 10,
  },
  bullet: {
    fontSize: 14,
    color: Colors.fontprimary,
    fontFamily: Fonts.secondary,
    marginBottom: 6,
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

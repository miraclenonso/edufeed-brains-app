import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Modal from 'react-native-modal'
import Colors from '../../themes/colors'
import Fonts from '../../themes/font'

const ModalInfo = ({ isVisible, onClose }) => {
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
            The JAMB syllabus is a detailed guide provided by the Joint Admissions and Matriculation Board (JAMB) that tells you:
          </Text>

          <Text style={styles.bullet}>✅ The topics you’re expected to study for each subject.</Text>
          <Text style={styles.bullet}>✅ The objectives you should be able to achieve after studying each topic.</Text>
          <Text style={styles.bullet}>✅ The recommended textbooks you can use to prepare.</Text>

          <Text style={styles.paragraph}>
            It helps you focus your study on the right areas and avoid wasting time on topics that are not part of the exam.
          </Text>

          <Text style={styles.popupTitle}>📝 Why is it important?</Text>
          <Text style={styles.bullet}>🎯 It shows you exactly what JAMB will set questions from.</Text>
          <Text style={styles.bullet}>📚 It helps you plan your reading and revision better.</Text>
          <Text style={styles.bullet}>🧠 It helps you avoid confusion by sticking to the correct content.</Text>

          <Text style={styles.paragraph}>
            Whether you're preparing for English, Chemistry, Government, or any other subject — the syllabus is your official roadmap.
          </Text>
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
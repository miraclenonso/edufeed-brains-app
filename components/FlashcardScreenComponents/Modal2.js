import React, { useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native'
import Modal from 'react-native-modal'
import Colors from '../../themes/colors'
import Fonts from '../../themes/font'

const Modal2 = ({ visible, onClose, onConfirm, selectedSubject }) => {
  const [selectedTopic, setSelectedTopic] = useState(null)

  const handleConfirm = () => {
    if (selectedTopic) {
      onConfirm(selectedTopic)
    } else {
      onClose()
    }
  }

  // Define topics based on subject
  let topics = []

  if (selectedSubject === 'Physics') {
    topics = [
      { id: 'motion', label: 'Motion' },
      { id: 'forces', label: 'Forces' },
      { id: 'energy', label: 'Energy' },
      { id: 'light', label: 'Light' },
    ]
  } else if (selectedSubject === 'Chemistry') {
    topics = [
      { id: 'matter', label: 'Acids, Bases and Salts' },
      { id: 'atoms', label: 'Atomic Structure' },
      { id: 'bonding', label: 'Chemical Bonding' },
      { id: 'acids', label: 'Acids & Bases' },
    ]
  } else if (selectedSubject === 'Biology') {
    topics = [
      { id: 'cells', label: 'Cell Structure' },
      { id: 'photosynthesis', label: 'Photosynthesis' },
      { id: 'digestion', label: 'Digestion' },
      { id: 'reproduction', label: 'Reproduction' },
    ]
  }

  return (
    <Modal
      isVisible={visible}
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

        <Text style={styles.popupTitle}>Select Topic</Text>

        <FlatList
          data={topics}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const isSelected = selectedTopic === item.label
            return (
              <TouchableOpacity
                style={[styles.categoryItem, isSelected && styles.categorySelected]}
                onPress={() => setSelectedTopic(item.label)}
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
            !selectedTopic && { opacity: 0.5 },
          ]}
          disabled={!selectedTopic}
          onPress={handleConfirm}
        >
          <Text style={styles.confirmButtonText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  )
}

export default Modal2

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  openButton: {
    backgroundColor: Colors.fontprimary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  openButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: Fonts.primary,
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

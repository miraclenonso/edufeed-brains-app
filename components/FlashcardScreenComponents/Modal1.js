import React, { useState, useEffect } from 'react'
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

const categories = [
  { id: 'mathematics', label: 'Mathematics' },
  { id: 'english', label: 'English' },
  { id: 'chemistry', label: 'Chemistry' },
  { id: 'physics', label: 'Physics' },
  { id: 'biology', label: 'Biology' },
  { id: 'economics', label: 'Economics' },
  { id: 'government', label: 'Government' },
  { id: 'crs', label: 'CRS' },
]

const Modal1 = ({ visible, onClose, onConfirm }) => {
  const [selectedSubject, setSelectedSubject] = useState(null)

  const handleConfirm = () => {
    if (selectedSubject) {
      onConfirm(selectedSubject)
    } else {
      onClose()
    }
  }

  useEffect(() => {
    console.log("Modal visibility changed:", visible);
  }, [visible]);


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

        <Text style={styles.popupTitle}>Select Subject</Text>

        <FlatList
          data={categories}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const isSelected = selectedSubject === item.label
            return (
              <TouchableOpacity
                style={[styles.categoryItem, isSelected && styles.categorySelected]}
                onPress={() => setSelectedSubject(item.label)}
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
            !selectedSubject && { opacity: 0.5 },
          ]}
          disabled={!selectedSubject}
          onPress={handleConfirm}
        >
          <Text style={styles.confirmButtonText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  )
}

export default Modal1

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

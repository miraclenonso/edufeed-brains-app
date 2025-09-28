import React, { useState, useEffect } from 'react'
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import Modal from 'react-native-modal'
import Colors from '../../../../themes/colors'
import Fonts from '../../../../themes/font'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'
import supabase from '../../../../supabase/supabase'
import DeviceInfo from 'react-native-device-info'

const FlagModal = ({ 
  isVisible, 
  onClose, 
  userId,
  questions,
  setFlagged
}) => {
  const [reason, setReason] = useState('')
  const [loading, setLoading] = useState(false)
  const [appVersion, setAppVersion] = useState('');

  useEffect(() => {
    setAppVersion(DeviceInfo.getVersion()); // Fetch version on mount
  }, []);

  const handleSubmit = async () => {
    if (!reason.trim()) return

    setLoading(true)

    const { error } = await supabase
      .from('flagged')
      .insert([
        {
          category: 'note_question',       // or dynamic category if you want
          data: JSON.stringify(questions), // store as text
          user_id: userId,
          reason: reason.trim(),
          status: 'pending',     
          app_version: appVersion 
        }
      ])

    setLoading(false)
    setFlagged(true)

    if (error) {
      console.error('Error inserting flag:', error)
    } else {
      setReason('')
      onClose()
    }
  }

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
          <Text style={styles.popupTitle}>🚩 Flag This Question Set</Text>
          <Text style={styles.paragraph}>
            Let us know what’s wrong with this question set. Your feedback helps us improve quality for everyone.
          </Text>

          <Text style={styles.paragraph}>Reason for flagging:</Text>

          <TextInput
            value={reason}
            onChangeText={setReason}
            placeholder="E.g. Wrong answers, irrelevant content, offensive language..."
            placeholderTextColor={Colors.fontsecondary}
            style={styles.textInput}
            multiline
            numberOfLines={4}
          />

          <TouchableOpacity 
            style={[styles.submitButton, loading && { opacity: 0.6 }]} 
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.submitButtonText}>
              {loading ? 'Submitting...' : 'Submit Flag'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </Modal>
  )
}

export default FlagModal

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0,
  },
  popupBox: {
    backgroundColor: Colors.bgsecondary,
    padding: 20,
    borderRadius: 20,
    width: '75%',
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
  textInput: {
    borderWidth: 1,
    borderColor: Colors.fontsecondary,
    borderRadius: 10,
    padding: 10,
    fontSize: 14,
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
    marginBottom: 20,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: "#F28C6B",
    paddingVertical: 12,
    borderRadius: 10,
    width: wp,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontFamily: Fonts.primary,
    fontSize: 15,
  },
})

import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native'
import Modal from 'react-native-modal'
import Fonts from '../../../../themes/font'
import Colors from '../../../../themes/colors'
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen'

const Passage = ({ isModalVisible, setModalVisible, passage }) => {

  const formatText = (text) => {
    if (typeof text !== 'string') return text;

    const trimmed = text.trim();

    // Split into parts: __bold__, _underline_, #italic#
    const parts = trimmed.split(/(__[^_]+__|_[^_]+_|#[^#]+#)/g);

    return parts.map((part, index) => {
      // Bold: __word__
      if (part.startsWith('__') && part.endsWith('__') && part.length > 4) {
        const cleanText = part.slice(2, -2);
        return (
          <Text key={index} style={{ fontWeight: 'bold' }}>
            {cleanText}
          </Text>
        );
      }
      // Underline: _word_
      else if (part.startsWith('_') && part.endsWith('_') && part.length > 2) {
        const cleanText = part.slice(1, -1);
        return (
          <Text key={index} style={{ textDecorationLine: 'underline' }}>
            {cleanText}
          </Text>
        );
      }
      // Italics: #word#
      else if (part.startsWith('#') && part.endsWith('#') && part.length > 2) {
        const cleanText = part.slice(1, -1);
        return (
          <Text key={index} style={{ fontFamily: Fonts.italic }}>
            {cleanText}
          </Text>
        );
      }
      // Normal
      else {
        return <Text key={index}>{part}</Text>;
      }
    });
  };

  return (
    <View>
      <View style={styles.container}>
        <Modal
          isVisible={isModalVisible}
          onBackdropPress={() => setModalVisible(false)}
          backdropColor="#000"
          backdropOpacity={0.4}
          animationIn="zoomIn"
          animationOut="zoomOut"
          style={styles.modal}
        >
          <View style={styles.popupBox}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>

            <Text style={styles.popupTitle}>Passage</Text>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.passageText}>
                {formatText(passage)}
              </Text>
            </ScrollView>
          </View>
        </Modal>
      </View>
    </View>
  )
}

export default Passage

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    backgroundColor: 'transparent',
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
    width: '85%',
    maxHeight: '70%',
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
  passageText: {
    fontSize: 15,
    color: Colors.fontprimary,
    fontFamily: Fonts.secondary,
    lineHeight: 24,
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
  viewPassage: {
    color: Colors.fontprimary,
    fontSize: 16,
    fontFamily: Fonts.secondary,
    textDecorationLine: 'underline',
    marginTop: 30,
  },
})

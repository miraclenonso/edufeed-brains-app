import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Animated,
} from 'react-native'
import React, { useState, useRef } from 'react'
import Modal from 'react-native-modal'
import Fonts from '../../themes/font'
import Colors from '../../themes/colors'
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen'

const categories = [
  { id: 'all', label: 'All' },
  { id: 'general', label: 'General' },
  { id: 'forum', label: 'Forum' },
]

const Header = ({ navigation }) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const scaleAnim = useRef(new Animated.Value(1)).current

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start()
  }

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start()
    setModalVisible(true)
  }

  const handleConfirm = () => {
    console.log('Selected category:', selectedCategory)
    setModalVisible(false)
  }

  return (
    <View>
      <View style={styles.allsections}>
        <View style={styles.sectionOne}>
          <Pressable onPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else {
              navigation.navigate('HomeScreen');
            }}}>
            <Image
              style={styles.iconUI}
              source={require('../../images/arrow-left.png')}
            />
          </Pressable>
          <View>
            <Text style={styles.txtOneUI}>Notification</Text>
          </View>
        </View>

        {/* Animated Forum Button */}
        {/*<Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Pressable
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            style={styles.sectionTwo}
          >
            <Text style={styles.txtTwoUI}>Forum</Text>
            <Image
              style={styles.dropdowniconUI}
              source={require('../../images/caret-down.png')}
            />
          </Pressable>
        </Animated.View>*/}
      </View>


      {/* Modal Section */}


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
            {/* Close Button */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>

            <Text style={styles.popupTitle}>Select Category</Text>

            <FlatList
              data={categories}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => {
                const isSelected = selectedCategory === item.id
                return (
                  <TouchableOpacity
                    style={[
                      styles.categoryItem,
                      isSelected && styles.categorySelected,
                    ]}
                    onPress={() => setSelectedCategory(item.id)}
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
                !selectedCategory && { opacity: 0.5 },
              ]}
              disabled={!selectedCategory}
              onPress={handleConfirm}
            >
              <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  iconUI: {
    height: wp('10%'),
    width: wp('10%'),
    tintColor: Colors.fontprimary,
    resizeMode: 'contain',
  },
  txtOneUI: {
    color: Colors.fontprimary,
    fontFamily: Fonts.primary,
    fontSize: wp('5.5%'),
    marginLeft: wp('3%'),
  },
  sectionOne: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdowniconUI: {
    height: wp('6%'),
    width: wp('6%'),
    tintColor: 'white',
    resizeMode: 'contain',
  },
  sectionTwo: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.fontprimary,
    width: wp('23%'),
    paddingVertical: 1.5,
    borderRadius: 8,
  },
  txtTwoUI: {
    color: 'white',
    fontFamily: Fonts.secondary,
    fontSize: wp('3.5%'),
    marginLeft: wp('3%'),
    paddingVertical: 3.5,
  },
  allsections: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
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

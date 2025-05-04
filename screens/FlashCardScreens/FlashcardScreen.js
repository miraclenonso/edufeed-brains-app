import { StatusBar, View, ToastAndroid } from 'react-native';
import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import styles from '../../styles/FlashcardStyles/FlashcardStyle';
import Colors from '../../themes/colors';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import Header from '../../components/FlashcardScreenComponents/Header';
import Modal1 from '../../components/FlashcardScreenComponents/Modal1';
import Modal2 from '../../components/FlashcardScreenComponents/Modal2';
import FlashCardList from '../../components/FlashcardScreenComponents/Card';
import FilterBottomSheet from '../../components/FlashcardScreenComponents/FilterBottomSheet';
import ShimmerLoading from '../../components/FlashcardScreenComponents/ShimmerLoading';

const FlashcardScreen = ({ navigation }) => {
  const [showSheet, setShowSheet] = useState(false);
  const [isSubjectModalVisible, setIsSubjectModalVisible] = useState(false);
  const [isTopicModalVisible, setIsTopicModalVisible] = useState(false);
  const [tempSelectedSubject, setTempSelectedSubject] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [tempSelectedTopic, setTempSelectedTopic] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [filterClicked, setFilterClicked] = useState(false);
  const [showShimmer, setShowShimmer] = useState(false); 

  const modalDelay = 300;
  const afterModalCloseDelay = 400;

  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor(Colors.bgprimary, false);
        } catch (error) {
          console.log('Failed to set navigation bar color:', error);
        }
      };
      setNavBarColor();
    }, [])
  );

  const handleOpenSheet = () => {
    setShowShimmer(true); // Start shimmer immediately
    setShowSheet(true);
  };

  const handleCloseSheet = (closedViaFilter = false) => {
    setShowSheet(false);
    if (closedViaFilter) {
    // Case 1: Filter clicked - hide shimmer immediately
      setShowShimmer(false); 
      console.log("SHIMMER CLOSED");
    } else {
    // Case 2: Tapped outside - hide after delay
      setTimeout(() => {
        setShowShimmer(false);
        console.log("SHIMMER TAPPED CLOSED");
      }, afterModalCloseDelay); 
    }
  };

  const handleFilter = () => {
    setSelectedSubject(tempSelectedSubject);
    setSelectedTopic(tempSelectedTopic);
    setFilterClicked(true);
    handleCloseSheet(true);
  };

  const handleFilterComplete = () => {
    setFilterClicked(false);
  };

  const handleOpenSubjectModal = () => {
    setTimeout(() => {
      setIsSubjectModalVisible(true);
    }, modalDelay);
  };

  const handleOpenTopicModal = () => {
    if (!tempSelectedSubject) {
      ToastAndroid.show("Select a subject", ToastAndroid.SHORT);
      return;
    }
    setTimeout(() => {
      setIsTopicModalVisible(true);
    }, modalDelay);
  };

  const handleCloseSubjectModal = () => {
    setIsSubjectModalVisible(false);
  };

  const handleCloseTopicModal = () => {
    setIsTopicModalVisible(false);
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Main Content */}
      <View style={styles.mainBG}>
        <StatusBar backgroundColor={Colors.bgprimary} barStyle="dark-content" />
        <Header navigation={navigation} onFilterPress={handleOpenSheet} />

        {showShimmer ? (
          <ShimmerLoading />
        ) : (
          <FlashCardList 
            filterClicked={filterClicked}
            onFilterComplete={handleFilterComplete}
            selectedSubject={selectedSubject}
            selectedTopic={selectedTopic}
          />
        )}
      </View>

      {/* Modals */}
      <Modal1
        visible={isSubjectModalVisible}
        onClose={handleCloseSubjectModal}
        onConfirm={(subject) => {
          setTempSelectedSubject(subject);
          setTempSelectedTopic(null);
          handleCloseSubjectModal();
        }}
      />
      <Modal2
        visible={isTopicModalVisible}
        onClose={handleCloseTopicModal}
        onConfirm={(topic) => {
          setTempSelectedTopic(topic);
          handleCloseTopicModal();
        }}
        selectedSubject={tempSelectedSubject}
      />
      <FilterBottomSheet
        visible={showSheet}
        onClose={() => handleCloseSheet(false)}
        onFilter={handleFilter}
        onOpenModal1={handleOpenSubjectModal}
        onOpenModal2={handleOpenTopicModal}
        selectedSubject={tempSelectedSubject} // Show temp selection
        selectedTopic={tempSelectedTopic}  
      />
    </View>
  );
};

export default FlashcardScreen;

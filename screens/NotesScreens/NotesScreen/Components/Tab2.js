import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import SearchBar2 from './SearchBar2';
import History from './History';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { clearNoteHistory } from '../../../../storage/noteHistory';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const Tab2 = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [topics, setTopics] = useState([]);

  const handleClearHistory = async () => {
    await clearNoteHistory(); // clear from storage
    setTopics([]); // clear from UI
  };

  return (
    <View style={styles.mainBG}>
      <SearchBar2 searchText={searchText} setSearchText={setSearchText} />
      
      {topics.length !== 0 && (
        <TouchableOpacity onPress={handleClearHistory}>
          <Text style={styles.clearHistTXT}>Clear History</Text>
        </TouchableOpacity>
      )}

      <History 
        searchText={searchText} 
        navigation={navigation} 
        topics={topics}
        setTopics={setTopics}
      />
    </View>
  );
};

export default Tab2;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
  },
  clearHistTXT: {
    fontFamily: Fonts.primary,
    color: Colors.orangespecial,
    fontSize: wp('3.5%'),
    marginTop: wp('2%'),
    marginLeft: wp('2%'),
    textDecorationLine: 'underline',
  }
});

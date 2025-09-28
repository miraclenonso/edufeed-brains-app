import { StyleSheet, View, Text } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import SearchBar from './SearchBar';
import ResultGroup from './ResultGroup';
import LottieView from 'lottie-react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';

const Body = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const searchInputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 300);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <SearchBar 
        query={query} 
        setQuery={setQuery} 
        ref={searchInputRef}
        autoFocus={true}
      />
      
      {query.length > 0 ? (
        <ResultGroup navigation={navigation} query={query} />
      ) : (
        <View style={styles.emptyState}>
          <LottieView 
            source={require('../../../../assets/lottie/search.json')}
            autoPlay
            loop
            style={styles.lottie}
          />
          <Text style={styles.emptyTitle}>What would you like to study?</Text>
          <Text style={styles.emptySubtitle}>Search for notes, flashcards, or topics</Text>
        </View>
      )}
    </View>
  );
};

export default Body;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: hp('2%'), // Add some padding at the top
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp('10%'),
    marginBottom: hp('15%'), // Reduced margin to account for keyboard
  },
  lottie: {
    width: wp('60%'),
    height: wp('60%'),
  },
  emptyTitle: {
    fontSize: wp('5%'),
    fontFamily: Fonts.primary,
    color: Colors.fontprimary,
    marginTop: hp('2%'),
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: wp('3.8%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontsecondary,
    marginTop: hp('1%'),
    opacity: 0.7,
    textAlign: 'center',
  }
});
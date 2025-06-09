import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import SearchBar from './SearchBar';
import NOTE from './NOTE';

const Tab1 = ({navigation}) => {
  return (
    <View style={styles.mainBG}>
      <SearchBar navigation={navigation} />
      <NOTE navigation={navigation}/>
    </View>
  )
}

export default Tab1

const styles = StyleSheet.create({
    mainBG: {
        flex: 1,
    },
})
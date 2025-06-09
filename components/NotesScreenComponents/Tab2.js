import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import SearchBar2 from './SearchBar2'
import History from './History'
import NoHistory from './NoHistory'

const Tab2 = () => {

  const [searchText, setSearchText] = useState('');

  return (
    <View style={styles.mainBG}>
      <SearchBar2 searchText={searchText} setSearchText={setSearchText}/>
      <History searchText={searchText} />
    </View>
  )
}

export default Tab2

const styles = StyleSheet.create({
    mainBG: {
        flex: 1,
    }
})
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import NotePracticeMCQ from './NotePracticeMCQ'

const Tab2 = () => {
  return (
    <View style={styles.mainBG}>
      <NotePracticeMCQ/>
    </View>
  )
}

export default Tab2

const styles = StyleSheet.create({
    mainBG: {
        flex: 1,
    }
})
import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import Body from './Body'

const Tab1 = ({navigation}) => {
  return (
    <View style={styles.mainBG}>
      <Body/>
    </View>
  )
}

export default Tab1

const styles = StyleSheet.create({
    mainBG: {
        flex: 1,
    },
})
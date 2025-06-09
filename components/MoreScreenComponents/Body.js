import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from './Header'
import Sections from './Sections'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Body = ({navigation}) => {
  return (
    <View style={styles.mainBG}>
        <Header navigation={navigation} />
        <Sections navigation={navigation} />
    </View>
  )
}

export default Body

const styles = StyleSheet.create({
    mainBG: {
        marginBottom: wp('15%'),
    },
})
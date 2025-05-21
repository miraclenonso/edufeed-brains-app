import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const Tab1 = () => {
  return (
    <View style={styles.mainBG}>
      <View style={styles.noteBG}>
        <View style={styles.noteIMGUI}>
            <Image style={styles.noteIMG} source={{uri: 'https://iili.io/JZMQ9M7.jpg'}}/>
        </View>
        <View>

        </View>
      </View>
    </View>
  )
}

export default Tab1

const styles = StyleSheet.create({
    mainBG: {
        flex: 1,
    },
    noteIMG: {
        width: wp("10%"),
        height: wp("10%"),
        borderRadius: 10,
    }
})
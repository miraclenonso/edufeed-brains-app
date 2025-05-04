import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import React, {useState} from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';

const Notification = ({navigation}) => {
  return (
    <View style={styles.mainBG}>
      <Pressable onPress={()=> navigation.navigate("ViewNotificationScreen")} style={styles.notificationUI}>
        <View>
            <Image style={styles.notificationIcon} source={{uri: "https://iili.io/JZOfiLx.jpg"}}/> 
        </View>
        <View style={styles.allwrapUI}>
            <View style={styles.titleUI}>
                <Text style={styles.titleTxt}>Comment Upvote</Text>
                <View style={styles.dot}><Text>.</Text></View>
            </View>
            <View style={styles.descriptionUI}>
                <Text style={styles.descriptionTxt} numberOfLines={2}>Miracle upvoted your comment on michael's post that talks about the time it takes for hydrogen...</Text>
            </View>
            <View style={styles.timeUI}>
                <Image style={styles.timeIcon} source={require("../../images/clock-icon.png")}/>
                <Text style={styles.timeTxt}>3 sec ago</Text>
            </View>
        </View>
      </Pressable>
    </View>
  )
}

export default Notification

const styles = StyleSheet.create({
    notificationUI: {
        backgroundColor: 'white',
        width: wp("88%"),
        borderRadius: 20,
        display: 'flex',
        flexDirection: 'row',
        overflow: 'hidden',
        padding: 10,
    },
    mainBG: {
        flex: 1,
        alignItems: 'center',
        marginTop: "8%",
    },
    notificationIcon: {
        width: wp("8.5%"),
        height: wp("8.5%"),
        borderRadius: 50,
    },
    titleTxt: {
        color: Colors.fontprimary,
        fontFamily: Fonts.primary,
        fontSize: wp("4.3%"),
        opacity: 0.9,
    },
    descriptionTxt: {
        color: Colors.fontprimary,
        fontFamily: Fonts.secondary,
        fontSize: wp("3.5%"),
    },
    timeTxt: {
        color: Colors.fontprimary,
        fontFamily: Fonts.secondary,
        fontSize: wp("3.5%"),
        opacity: 0.6,
        marginLeft: 4,
    },
    timeUI: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
    },
    timeIcon: {
        width: wp("3.5%"),
        height: wp("3.5%"),
        resizeMode: 'contain',
        opacity: 0.6,
        tintColor: Colors.fontsecondary,
    },
    titleUI: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    dot: {
        backgroundColor: 'red',
        width: wp("2%"),
        height: wp("2%"),
        borderRadius: 20,
        marginLeft: 7,
        marginTop: 2.5,
    },
    allwrapUI: {
        marginLeft: 5,
    },
    descriptionUI: {
        paddingRight: "4%",
    }
})
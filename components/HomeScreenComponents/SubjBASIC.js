import { StyleSheet, Text, View, Image, Pressable, TouchableOpacity } from 'react-native'
import React from 'react'
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const SubjBASIC = () => {
  return (
    <View style={styles.mainUI}>
      <View>
        <Text style={styles.subjectTxt}>Subjects</Text>
      </View>

      <View style={styles.allSubjUI}>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZMgob9.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>Mathematics</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZMQ9M7.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>English</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZOfiLx.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>Quantitative</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZNpSti.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>Verbal</Text>
            </View>
        </View>

      </View>

      {/* Add margin top to the second row */}

      {/*
      <View style={[styles.allSubjUI, styles.secondRow]}>
        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZVc4v2.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>Physics</Text>
            </View>
        </View>

         <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZVKLLF.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>Economics</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZVw6yg.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>Government</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZVGJUJ.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>Account</Text>
            </View>
        </View>

      </View>

      

      <View style={styles.seemoreUI}>
        <TouchableOpacity style={styles.mainseemoreUI}>
          <Text style={styles.txtseemoreUI}>See All</Text>
        </TouchableOpacity>
      </View>

      */}

    </View>
  )
}

export default SubjBASIC;

const styles = StyleSheet.create({
    mainUI: {
        marginTop: hp("3%"),
        flex: 1,
        marginHorizontal: -wp("3%"),
    },
    subjectTxt: {
        color: Colors.fontprimary,
        fontFamily: Fonts.primary,
        fontSize: wp("3.5%"),
        marginLeft: wp("4%"),
    },
    subIcon: {
        height: wp("15%"),
        width: wp("15%"),
        borderRadius: 30,
        resizeMode: 'cover',
    },
    allSubjUI: {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: wp("3%"),
    },
    perSubjUI: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: "25%",
    },
    subTXT: {
        color: Colors.fontsecondary,
        fontFamily: Fonts.secondary,
        fontSize: wp("3%"),
    },
    secondRow: {
        marginTop: wp("5%"),  // Adds space above the second row of subjects
    },
    seemoreUI: {
        marginTop: wp("4%"),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    mainseemoreUI: {
        backgroundColor: Colors.fontprimary,
        paddingHorizontal: wp("5.5%"),
        paddingVertical: wp("1.5%"),
        borderRadius: 30,
    },
    txtseemoreUI: {
        color: Colors.bgprimary,
        fontFamily: Fonts.secondary,
    }
})

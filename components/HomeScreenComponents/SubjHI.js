import { StyleSheet, Text, View, Image, Pressable, TouchableOpacity } from 'react-native'
import React, {useEffect} from 'react'
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const SubjHI = ({selectedSemester}) => {

  return (

    <View style={styles.mainUI}>
      <View>
        <Text style={styles.subjectTxt}>Courses</Text>
      </View>

      {selectedSemester==="1st Sem" && (
        <>
        <View style={styles.allSubjUI}>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZMgob9.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>MATH 101</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://i.ibb.co/7d29RfcB/JZWo8Ft.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>GNS 101</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZMmAjj.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>BIO 101</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZVJBdN.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>CHEM 101</Text>
            </View>
        </View>

      </View>

      {/* Add margin top to the second row */}
      <View style={[styles.allSubjUI, styles.secondRow]}>
        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZVc4v2.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>PHY 101</Text>
            </View>
        </View>

         <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://i.ibb.co/3554xCRf/3YpE6Gt.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>CSC 101</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/3YpE4nl.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>CSC 131</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://i.ibb.co/sv8nqts6/3YmpY91.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>MATH 161</Text>
            </View>
        </View>

        </View>
        </>
      )}

      {/* FOR 200 LEVEL */}

      {selectedSemester==="2nd Sem" && (
        <>
        <View style={styles.allSubjUI}>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZMgob9.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>MATH 201</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://i.ibb.co/7d29RfcB/JZWo8Ft.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>ENT 211</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZMmAjj.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>CSC 217</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZVJBdN.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>CSC 213</Text>
            </View>
        </View>

      </View>

      {/* Add margin top to the second row */}
      <View style={[styles.allSubjUI, styles.secondRow]}>
        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/JZVc4v2.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>CSC 205</Text>
            </View>
        </View>

         <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://i.ibb.co/3554xCRf/3YpE6Gt.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>CSC 207</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://iili.io/3YpE4nl.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>CSC 221</Text>
            </View>
        </View>

        <View style={styles.perSubjUI}>
            <View>
                <Image style={styles.subIcon} source={{uri: "https://i.ibb.co/sv8nqts6/3YmpY91.jpg"}} />
            </View>
            <View>
                <Text style={styles.subTXT}>IFT 219</Text>
            </View>
        </View>

        </View>
        </>
      )}

      {/* 
      <View style={styles.seemoreUI}>
        <TouchableOpacity style={styles.mainseemoreUI}>
          <Text style={styles.txtseemoreUI}>See All</Text>
        </TouchableOpacity>
      </View>
      */}

    </View>
  )
}

export default SubjHI;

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

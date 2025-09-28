import { StyleSheet, Text, View, Image, Pressable} from 'react-native'
import React from 'react'
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const BottomMenu = ({navigation}) => {
  return (
    <View style={styles.bottomUI}>

      <Pressable onPress={()=> navigation.replace("HomeScreen")} style={styles.menuUI}>
        <View>
            <Image style={styles.iconUI} source={require("../../../../assets/images/BottomMenuIcons/home-icon.png")}/>
        </View>
        <View>
            <Text style={ styles.txtUI }>Home</Text>
        </View>
      </Pressable>

      <Pressable onPress={()=> navigation.replace("PracticeScreen")} style={styles.menuUI}>
        <View>
            <Image style={styles.iconUI} source={require("../../../../assets/images/BottomMenuIcons/exampractice-icon.png")}/>
        </View>
        <View>
            <Text style={styles.txtUI}>Practice</Text>
        </View>
      </Pressable>

      <Pressable style={styles.menuUI}>
        <View>
            <Image style={[styles.iconUI, {tintColor: Colors.fontprimary}]} source={require("../../../../assets/images/BottomMenuIcons/notes-icon.png")}/>
        </View>
        <View>
            <Text style={[styles.txtUI, {color: Colors.fontprimary}]}>Notes</Text>
        </View>
      </Pressable>

      <Pressable onPress={()=> navigation.replace("TopicDrillPreviewScreen")} style={styles.menuUI}>
        <View>
            <Image style={styles.iconUI} source={require("../../../../assets/images/BottomMenuIcons/Topic-Drill-3.png")}/>
        </View>
        <View>
            <Text style={styles.txtUI}>Drills</Text>
        </View>
      </Pressable>

      <Pressable onPress={()=> navigation.replace("MoreScreen")} style={styles.menuUI}>
        <View>
            <Image style={styles.iconUI} source={require("../../../../assets/images/BottomMenuIcons/more-icon.png")}/>
        </View>
        <View>
            <Text style={styles.txtUI}>More</Text>
        </View>
      </Pressable>

    </View>
  )
}

export default BottomMenu

const styles = StyleSheet.create({
  bottomUI: {
    display: 'flex',
    flexDirection: 'row',
    height: hp("8%"),
    backgroundColor: 'white',
    justifyContent: 'space-between',
    paddingHorizontal: wp("6.5%"),
  },
  iconUI: {
    width: wp("6.5%"),
    height: hp("6.5%"),
    resizeMode: 'contain',
    tintColor: "#CDCDCD",
  },
  menuUI: {
    alignItems: 'center',
    height: wp("6%"),
    width: wp("11%"),
    marginLeft: wp("-1.2%"),
    marginRight: wp("-1.2%"),
  },
  txtUI: {
    color: "#CDCDCD",
    fontFamily: Fonts.secondary,
    fontSize: wp("2.8%"),
    marginTop: hp("-1%"),
  }
})
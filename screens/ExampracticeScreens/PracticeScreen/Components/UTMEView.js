import { StyleSheet, Text, View } from 'react-native'
import React, {useState} from 'react'
import UTMEside1 from './UTMEside1'
import UTMEside2 from './UTMEside2'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const UTMEView = ({navigation, route }) => {

  const [time, setTime] = useState("40 min"); //FOR UTME
  const [mode, setMode] = useState("Practice Mode"); //FOR UTME

  return (
    <View style={{flex: 1, marginTop: wp("5%")}}>
      <UTMEside1 
        mode={mode} 
        setMode={setMode} 
        time={time} 
        setTime={setTime} 
      />
      
      <UTMEside2 
        mode={mode} 
        setMode={setMode} 
        time={time} 
        navigation={navigation} 
        route={route} 
      />
    </View>
  )
}

export default UTMEView

const styles = StyleSheet.create({})
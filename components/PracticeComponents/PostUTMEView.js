import { StyleSheet, Text, View } from 'react-native'
import React, {useState} from 'react'
import POSTUTMEside1 from './POSTUTMEside1'
import POSTUTMEside2 from './POSTUTMEside2'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const PostUTMEView = ({navigation}) => {

  const [timep, setTimep] = useState("40 min"); //FOR POST UTME
  const [modep, setModep] = useState("Practice Mode"); //FOR POST UTME
  const [institution, setInstitution] = useState("UNILAG"); //FOR POST UTME

  return (
    <View style={{flex: 1, marginTop: wp("5%")}}>
      <POSTUTMEside1 modep={modep} setModep={setModep} institution={institution} setInstitution={setInstitution} timep={timep} setTimep={setTimep} />
      <POSTUTMEside2 modep={modep} setModep={setModep} timep={timep} institution={institution} setInstitution={setInstitution} navigation={navigation} />
    </View>
  )
}

export default PostUTMEView

const styles = StyleSheet.create({})
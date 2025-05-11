import { StyleSheet, Text, View } from 'react-native'
import React, {useState} from 'react'
import SelectExam1 from './SelectExam1'
import UTMEside1 from './UTMEside1'
import UTMEside2 from './UTMEside2'
import POSTUTMEside1 from './POSTUTMEside1'
import POSTUTMEside2 from './POSTUTMEside2'

const MainView1 = ({navigation}) => {

  const [exam, setExam] = useState("UTME");
  const [time, setTime] = useState("40 min"); //FOR UTME
  const [timep, setTimep] = useState("40 min"); //FOR POST UTME
  const [mode, setMode] = useState("Practice Mode"); //FOR UTME
  const [modep, setModep] = useState("Practice Mode"); //FOR POST UTME
  const [institution, setInstitution] = useState("UNILAG"); //FOR POST UTME

  return (
    <View style={{flex: 1}}>
      <SelectExam1 exam={exam} setExam={setExam}/>
      {exam == "UTME" && (
        <>
        <UTMEside1 mode={mode} setMode={setMode} time={time} setTime={setTime} />
        <UTMEside2 mode={mode} setMode={setMode} time={time} exam={exam} navigation={navigation} />
        </>
      )}
      {exam == "Post-UTME" && (
        <>
        <POSTUTMEside1 modep={modep} setModep={setModep} institution={institution} setInstitution={setInstitution} timep={timep} setTimep={setTimep} />
        <POSTUTMEside2 modep={modep} setModep={setModep} exam={exam} timep={timep} institution={institution} setInstitution={setInstitution} navigation={navigation} />
        </>
      )}
    </View>
  )
}

export default MainView1

const styles = StyleSheet.create({})
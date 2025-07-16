import { StyleSheet, Text, View } from 'react-native'
import React, {useState} from 'react'
import SelectExam2 from './SelectExam2'
import Olevel1 from './Olevel1'
import Olevel2 from './Olevel2'

const MainView2 = ({navigation}) => {

  const [exam, setExam] = useState("WAEC");
  const [time, setTime] = useState("40 min"); 
  const [mode, setMode] = useState("Practice Mode");

  return (
    <View style={{flex: 1}}>
      <SelectExam2 exam={exam} setExam={setExam}/>
      <Olevel1 mode={mode} setMode={setMode} time={time} setTime={setTime} />
      <Olevel2 mode={mode} setMode={setMode} time={time} exam={exam} navigation={navigation} />
    </View>
  )
}

export default MainView2

const styles = StyleSheet.create({})
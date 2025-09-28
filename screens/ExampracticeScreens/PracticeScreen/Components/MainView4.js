import { StyleSheet, Text, View } from 'react-native'
import React, {useState} from 'react'
import NCEE1 from './NCEE1';
import NCEE2 from './NCEE2';
const MainView4 = ({navigation}) => {

  const [exam, setExam] = useState("NCEE");
  const [time, setTime] = useState("40 min"); 
  const [mode, setMode] = useState("Practice Mode");

  return (
    <View style={{flex: 1}}>
      <NCEE1 mode={mode} setMode={setMode} time={time} setTime={setTime} />
      <NCEE2 mode={mode} setMode={setMode} time={time} exam={exam} navigation={navigation} />
    </View>
  )
}

export default MainView4

const styles = StyleSheet.create({})
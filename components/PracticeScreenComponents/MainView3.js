import { StyleSheet, Text, View } from 'react-native'
import React, {useState} from 'react'
import BECE1 from './BECE1';
import BECE2 from './BECE2';
const MainView3 = ({navigation}) => {

  const [exam, setExam] = useState("BECE");
  const [time, setTime] = useState("40 min"); 
  const [mode, setMode] = useState("Practice Mode");

  return (
    <View style={{flex: 1}}>
      <BECE1 mode={mode} setMode={setMode} time={time} setTime={setTime} />
      <BECE2 mode={mode} setMode={setMode} time={time} exam={exam} navigation={navigation} />
    </View>
  )
}

export default MainView3

const styles = StyleSheet.create({})
import { StyleSheet, Text, View } from 'react-native'
import React, {useState} from 'react'
import HI1 from './HI1'
import HI2 from './HI2'

const MainView5 = ({navigation}) => {

  const [exam, setExam] = useState("University");
  const [time, setTime] = useState("40 min"); //FOR HI
  const [question, setQuestion] = useState("40"); //FOR HI
  const [mode, setMode] = useState("Practice Mode"); //FOR HI

  return (
    <View style={{flex: 1}}>
      <HI1 mode={mode} setMode={setMode} question={question} setQuestion={setQuestion} time={time} setTime={setTime} />
      <HI2 mode={mode} setMode={setMode} question={question} time={time} exam={exam} navigation={navigation} />
    </View>
  )
}

export default MainView5

const styles = StyleSheet.create({})
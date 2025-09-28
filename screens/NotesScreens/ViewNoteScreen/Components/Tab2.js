import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import NotePracticeMCQ from './NotePracticeMCQ'

const Tab2 = ({
  htmlContent, 
  setModalVisible,
  questions, 
  setQuestions,
  flagged,
  setFlagged
}) => {

  return (
    <View style={styles.mainBG}>
      <NotePracticeMCQ 
        htmlContent={htmlContent}
        setModalVisible={setModalVisible}
        questions={questions}
        setQuestions={setQuestions}
        flagged={flagged}
        setFlagged={setFlagged}
      />
    </View>
  )
}

export default Tab2

const styles = StyleSheet.create({
    mainBG: {
        flex: 1,
    }
})
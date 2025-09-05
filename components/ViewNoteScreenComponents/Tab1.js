import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import Body from './Body'

const Tab1 = ({
  navigation, 
  title, 
  subject, 
  htmlContent, 
  setHtmlContent,
  isWebViewLoading,
  setIsWebViewLoading,
}) => {
  return (
    <View style={styles.mainBG}>
      <Body 
        title={title} 
        subject={subject} 
        htmlContent={htmlContent}
        setHtmlContent={setHtmlContent}
        isWebViewLoading={isWebViewLoading}
        setIsWebViewLoading={setIsWebViewLoading}
      />
    </View>
  )
}

export default Tab1

const styles = StyleSheet.create({
    mainBG: {
        flex: 1,
    },
})
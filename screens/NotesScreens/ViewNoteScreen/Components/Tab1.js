import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Body from './Body'

const Tab1 = ({
  navigation, 
  title, 
  noteid,
  subject, 
  htmlContent, 
  setHtmlContent,
  isWebViewLoading,
  setIsWebViewLoading,
}) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setTimeout(()=> setIsReady(true), 200);
  }, []);

  return (
    <View style={styles.mainBG}>
      {isReady &&  
      <Body 
        title={title} 
        noteid={noteid}
        subject={subject} 
        htmlContent={htmlContent}
        setHtmlContent={setHtmlContent}
        isWebViewLoading={isWebViewLoading}
        setIsWebViewLoading={setIsWebViewLoading}
      />
      }
    </View>
  )
}

export default Tab1

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
  },
})

import { StyleSheet, Text, View, InteractionManager } from 'react-native'
import React, {useState, useEffect} from 'react'
import Body from './Body';
import Loading from './Loading';

const Tab1 = ({Subject}) => {

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      setIsReady(true);
    });
    return () => task.cancel();
  }, []);

  return (
    <View style={styles.mainBG}>
      {isReady ? <Body Subject={Subject} /> : <Loading />}
    </View>
  )
}

export default Tab1

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
  },
})
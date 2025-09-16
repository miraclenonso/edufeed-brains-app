import { StyleSheet, View, InteractionManager } from 'react-native';
import React, { useState, useEffect } from 'react';
import Body2 from './Body2';
import Loading from './Loading';

const Tab2 = ({ Subject }) => {

  const [isReady, setIsReady] = useState(false);
  
  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      setIsReady(true);
    });
    return () => task.cancel();
  }, []);

  return (
    <View style={styles.mainBG}>
      {isReady ? <Body2 Subject={Subject} /> : <Loading />}
    </View>
  );
};

export default Tab2;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
  },
});

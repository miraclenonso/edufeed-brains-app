import React, { useState } from 'react';
import { View, Text, Button, TextInput, StyleSheet } from 'react-native';
import Tts from 'react-native-tts';

const Speech = () => {
  const [text, setText] = useState('');

  const speakText = () => {
    if (text.trim() === '') {
      Tts.speak('Please enter some text to speak.');
    } else {
      Tts.speak(text);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Text to Speech</Text>
      <TextInput
        style={styles.input}
        placeholder="Type something..."
        value={text}
        onChangeText={setText}
      />
      <Button title="Speak" onPress={speakText} />
    </View>
  );
};

export default Speech;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#ededed',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#333',
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
  },
});

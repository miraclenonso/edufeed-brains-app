import { StyleSheet, Text, View, ScrollView, TouchableOpacity, ToastAndroid } from 'react-native';
import React, { useRef, useEffect } from 'react';
import Clipboard from '@react-native-clipboard/clipboard';
import { GoogleGenAI } from '@google/genai';
import Fonts from '../../themes/font';
import Colors from '../../themes/colors';

// ✨ Your API key (keep it secret in production!)
const GEMINI_API_KEY = 'AIzaSyCSYIvOUyc_me_5K4KKm2d68OZQbdt_XDw';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

const ChatAI = ({ messages, loading, onSendMessage }) => {
  const scrollViewRef = useRef();

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const handleCopy = (text) => {
    Clipboard.setString(text); // ✅ Correct usage
    ToastAndroid.show("Message copied to clipboard", ToastAndroid.SHORT);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.chatBox}
        showsVerticalScrollIndicator={false}
        ref={scrollViewRef}
        contentContainerStyle={styles.scrollContent}
      >
        {messages.map((msg, index) => (
          <TouchableOpacity
            key={index}
            onLongPress={() => handleCopy(msg.text)}
          >
            <View
              style={[
                styles.messageBubble,
                msg.sender === 'user' ? styles.userBubble : styles.botBubble,
              ]}
            >
              <Text style={styles.messageText}>{msg.text}</Text>
            </View>
          </TouchableOpacity>
        ))}

        {loading && (
          <View style={styles.thinking}>
            <Text style={styles.messageText}>Genio Thinking...</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default ChatAI;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 5,
    marginBottom: '35%',
  },
  chatBox: {
    marginBottom: 10,
  },
  scrollContent: {
    paddingBottom: '13%',
  },
  messageBubble: {
    padding: 10,
    marginVertical: 5,
    maxWidth: '80%',
    borderRadius: 15,
  },
  userBubble: {
    backgroundColor: '#C8E6C9',
    alignSelf: 'flex-end',
  },
  botBubble: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
  },
  messageText: {
    fontSize: 16,
    color: Colors.fontprimary,
  },
  thinking: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    padding: 10,
    marginVertical: 5,
    maxWidth: '80%',
    borderRadius: 15,
  },
});
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import React, { useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import Fonts from '../../themes/font';
import Colors from '../../themes/colors';

// ✨ Your API key (keep it secret in production!)
const GEMINI_API_KEY = 'AIzaSyCSYIvOUyc_me_5K4KKm2d68OZQbdt_XDw';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

const ChatAI = ({ messages, loading, onSendMessage }) => {
  const scrollViewRef = useRef();  // Reference to the ScrollView

  // Scroll to the bottom whenever new messages are added
  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);  // This hook runs whenever the messages change

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.chatBox}
        showsVerticalScrollIndicator={false}
        ref={scrollViewRef} // Attach the reference to the ScrollView
        contentContainerStyle={styles.scrollContent}
      >
        {messages.map((msg, index) => (
          <View
            key={index}
            style={[
              styles.messageBubble,
              msg.sender === 'user' ? styles.userBubble : styles.botBubble,
            ]}
          >
            <Text style={styles.messageText}>{msg.text}</Text>
          </View>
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
  }
});
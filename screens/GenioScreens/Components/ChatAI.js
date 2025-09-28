import { StyleSheet, Text, View, ScrollView, TouchableOpacity, ToastAndroid, Image } from 'react-native';
import React, { useRef, useEffect } from 'react';
import Clipboard from '@react-native-clipboard/clipboard';
import { GoogleGenAI } from '@google/genai';
import Fonts from '../../../themes/font';
import Colors from '../../../themes/colors';

const GEMINI_API_KEY = 'AIzaSyCSYIvOUyc_me_5K4KKm2d68OZQbdt_XDw';
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

const ChatAI = ({ messages, loading, onSendMessage }) => {
  const scrollViewRef = useRef();

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const handleCopy = (text) => {
    Clipboard.setString(text);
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
          <View 
            key={index} 
            style={[
              styles.messageContainer,
              msg.sender === 'user' ? styles.userContainer : styles.botContainer
            ]}
          >
            <View
              style={[
                styles.messageBubble,
                msg.sender === 'user' ? styles.userBubble : styles.botBubble,
              ]}
            >
              <Text style={styles.messageText}>{msg.text}</Text>
              <TouchableOpacity 
                style={styles.copyIcon} 
                onPress={() => handleCopy(msg.text)}
              >
                <Image
                  source={require('../../../assets/images/OtherIcons/copy-icon.png')}
                  style={styles.iconImage}
                />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {loading && (
          <View style={[styles.messageContainer, styles.botContainer]}>
            <View style={styles.thinking}>
              <Text style={styles.messageText}>Genio Thinking...</Text>
            </View>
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
  messageContainer: {
    marginVertical: 5,
    width: '100%',
  },
  userContainer: {
    alignItems: 'flex-end',
  },
  botContainer: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    padding: 10,
    maxWidth: '80%',
    borderRadius: 15,
    position: 'relative',
  },
  userBubble: {
    backgroundColor: '#C8E6C9',
  },
  botBubble: {
    backgroundColor: '#FFFFFF',
  },
  messageText: {
    fontSize: 16,
    color: Colors.fontprimary,
    marginBottom: 20, // Space for copy icon
  },
  thinking: {
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 15,
    maxWidth: '80%',
  },
  copyIcon: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    padding: 5,
  },
  iconImage: {
    width: 18,
    height: 18,
    tintColor: Colors.fontsecondary,
  },
});
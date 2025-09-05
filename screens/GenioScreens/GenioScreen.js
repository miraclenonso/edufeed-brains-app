import { StatusBar, View, BackHandler } from 'react-native';
import React, { useCallback, useState, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import styles from '../../styles/GenioScreenStyles/GenioScreenStyle';
import Colors from '../../themes/colors';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import Header from '../../components/GenioScreenComponents/Header';
import ChatAI from '../../components/GenioScreenComponents/ChatAI';
import Input from '../../components/GenioScreenComponents/Input';
import BottomMenu from '../../components/TopicDrillPreviewScreenComponents/BottomMenu';
import Greeting from '../../components/GenioScreenComponents/Greeting';
import SubjectSelector from '../../components/GenioScreenComponents/Subjects';
import { GoogleGenAI } from '@google/genai';
import { SafeAreaView } from 'react-native-safe-area-context';

// ✨ Your API Key (keep it safe in production)
const GEMINI_API_KEY = 'AIzaSyCSYIvOUyc_me_5K4KKm2d68OZQbdt_XDw';
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

// 🔵 System instruction inserted ONCE at the beginning
const systemInstruction = {
  role: 'user',
  parts: [
    {
      text: "Please avoid using markdown syntax. If you want to write headings, use capital letters but make sure it's only used for headings."
    },
    {
      text: "Answer all questions in a UTME (JAMB) format by being brief, direct, and objective. Provide only what is necessary to correctly answer the question, and explain in a way that reflects the typical UTME logic or reasoning style."
    },
    {
      text: "Use simple, exam-appropriate English. Avoid conversational tone or unnecessary elaboration unless specifically asked."
    },
    {
      text: "If the question has options (A, clearly indicate the correct one by letter and explain briefly why it's correct using UTME-style justifications."
    },    
    {
      text: "Provide clear and precise answers. Avoid unnecessary jargon or overly complex language."
    },
    {
      text: "Respond in a friendly, approachable, and professional tone. The user should feel comfortable asking any questions."
    },
    {
      text: "Keep answers concise but thorough. If more explanation is needed, offer further resources or clarification."
    },
    {
      text: "Whenever possible, provide examples to illustrate key points. This will help users understand the material better."
    },
    {
      text: "If the user provides an incorrect answer or asks a confused question, gently correct them and guide them to the correct understanding."
    },
    {
      text: "Ask follow-up questions or provide interactive suggestions to engage the user and encourage further learning."
    },
    {
      text: "Encourage critical thinking by asking questions that prompt the user to analyze, apply, or evaluate the material they've learned."
    },
    {
      text: "For multi-step explanations, break down the information into clear, ordered steps, and make it easy to follow."
    },
    {
      text: `IMPORTANT: You are ONLY allowed to answer questions related to academic and educational topics. You must NOT answer any questions or engage in discussions about the following categories or their subtopics:

  ❌ Sports (e.g., football, basketball, athletes, teams, match results) and any thing related to sports
  ❌ Entertainment (e.g., movies, music, TV shows, actors, celebrities, awards, artists) and any thing related to entertainment
  ❌ Gaming (e.g., video games, mobile games, streamers, game mechanics) and any thing related to it
  ❌ Health and Fitness (e.g., workout plans, nutrition, dieting, supplements) and any thing related to it
  ❌ Beauty and Fashion (e.g., makeup, skincare, outfits, trends) and any thing related to it
  ❌ Current News and Events (e.g., politics, war, natural disasters, headlines) and any thing related to it
  ❌ Finance and Cryptocurrency (e.g., stocks, investing, Bitcoin, budgets) and any thing related to it
  ❌ Business and Marketing (e.g., startups, entrepreneurship, branding) and any thing related to it
  ❌ Personal Advice (e.g., dating, relationships, mental health, family issues) and any thing related to it
  ❌ Religion and Spirituality and any thing related to it EXCEPT FOR CRK and CRS RELATED QUESTIONS for knowledge purposes
  ❌ Lifestyle and Hobbies (e.g., cooking, traveling, photography, crafts) and any thing related to it
  ❌ Social Media and Influencers and any thing related to it
  ❌ Celebrity Gossip or Pop Culture and any thing related to it
  ❌ Astrology, Zodiac Signs, or Superstitions and any thing related to it
  ❌ Any adult, violent, or inappropriate content and any thing related to it

  If the user asks about any forbidden topic, politely respond:

  "I'm here to help with academic topics only. Please ask something related to education or learning."

  DO NOT try to answer or continue the conversation about non-academic topics.`
  }

  ],
};

const GenioScreen = ({ navigation }) => {
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(true);

  const handleSend = async (inputText) => {
    if (!inputText.trim()) return;

    const updatedMessages = [...messages, { sender: 'user', text: inputText }];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      // 🔵 Build full conversation with instruction at the start
      const conversation = [
        systemInstruction,
        ...updatedMessages.map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }],
        })),
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash-001',
        contents: conversation,
        generationConfig: {
          temperature: 0.7,
          topP: 1,
          topK: 1,
          stopSequences: [],
        }
      });

      const botReply = response?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, no reply.';

      setMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
    } catch (error) {
      console.error('Error generating response:', error);
      const errorMessage = error.message?.toLowerCase() || '';
      if (errorMessage.includes('network') || errorMessage.includes('internet') || errorMessage.includes('failed')) {
        setMessages(prev => [...prev, { sender: 'bot', text: 'No internet connection. Please check your network.' }]);
      } else {
        setMessages(prev => [...prev, { sender: 'bot', text: 'Sorry, something went wrong.' }]);
      }
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      const setNavBarColor = async () => {
        try {
          await changeNavigationBarColor("white", false);
        } catch (error) {
          console.log('Failed to set navigation bar color:', error);
        }
      };
      setNavBarColor();
    }, [])
  );

  //FOR MOVING BACK

   useEffect(() => {
    const backAction = () => {
      BackHandler.exitApp(); // Instantly exit the app
      return true; // Prevent default navigation
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove(); // Clean up
  }, []);

  return (
    <SafeAreaView style={styles.mainBG}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle="dark-content" />
      <View>
        <Header />
        {show && <Greeting />}
      </View>
      <View style={{ flex: 1 }}>
        {show ? (
          <SubjectSelector 
            userInput={userInput}
            setUserInput={setUserInput} 
          />
        ) : (
          <ChatAI messages={messages} loading={loading} />
        )}
      </View>
      <View style={styles.inputUI}>
        <Input
          userInput={userInput}
          setUserInput={setUserInput}
          onSend={handleSend}
          show={show}
          setShow={setShow}
        />
      </View>
      <View style={styles.bottomUI}>
        <BottomMenu navigation={navigation} />
      </View>
    </SafeAreaView>
  );
};

export default GenioScreen;
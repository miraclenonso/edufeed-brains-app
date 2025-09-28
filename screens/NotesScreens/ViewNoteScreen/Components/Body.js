import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  useWindowDimensions,
  Image,
  TouchableOpacity,
} from 'react-native';
import { WebView } from 'react-native-webview';
import Tts from 'react-native-tts';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ShimmerLoadings from './ShimmerLoading';
import supabase from '../../../../supabase/supabase';
import NetInfo from '@react-native-community/netinfo';

const speakerIcon = require('../../../../assets/images/OtherIcons/speech-icon.png');
const muteIcon = require('../../../../assets/images/OtherIcons/speech-icon-2.png');

const Body = ({
  title, 
  subject, 
  htmlContent, 
  setHtmlContent,
  isWebViewLoading,
  setIsWebViewLoading,
}) => {

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(()=> {
    setHtmlContent("");
    setIsWebViewLoading(true);
  }, []);

  useEffect(() => {
    // Check internet connection first
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
      if (!state.isConnected) {
        
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchHtmlContent = async () => {
      const { data, error } = await supabase
      .from('utme_notes')
      .select('content')
      .ilike('title', title.toLowerCase())
      .ilike('subject', subject.toLowerCase())
      .single();

      if (error) {
        console.error('❌ Error fetching HTML:', error.message);
      } else {
        console.log(data.content);
        setHtmlContent(data.content || '');
      }
    };

    fetchHtmlContent();
  }, [title, subject, isConnected]);

  const speakText = () => {
    const plainText = htmlContent
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

    if (isSpeaking) {
      Tts.stop();
    } else {
      Tts.speak(plainText);
    }
    setIsSpeaking(!isSpeaking);
  };

  useEffect(() => {
    const onFinish = () => setIsSpeaking(false);
    const finishSubscription = Tts.addEventListener('tts-finish', onFinish);
    const cancelSubscription = Tts.addEventListener('tts-cancel', onFinish);
    return () => {
      finishSubscription.remove();
      cancelSubscription.remove();
    };
  }, []);

  const noteHTML = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Explanation</title>
      <script src="https://polyfill.io/v3/polyfill.min.js?features=es6"></script>
      <script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>
      <style>
        body {
          font-family: 'Segoe UI', sans-serif;
          background-color: #ededee;
          color: #2c2c2c;
          line-height: 1.7;
          font-size: 16px;
          overflow-x: hidden;
          padding-bottom: 50%;
        }

        h1, h2, h3 {
          color: #E97051;
          font-weight: 600;
        }

        h1 { font-size: 28px; }
        h2 { font-size: 24px; margin-top: 28px; }
        h3 { font-size: 20px; margin-top: 24px; }

        p {
          margin: 14px 0;
        }

        ul {
          padding-left: 24px;
          margin-top: 8px;
        }

        li {
          margin-bottom: 6px;
        }

        .math-block {
          background: #f6f8fa;
          border-left: 4px solid #E97051;
          padding: 12px 16px;
          margin: 20px 0;
          font-size: 18px;
          overflow-x: auto;
          white-space: nowrap;
          border-radius: 6px;
        }

        .note {
          background: #fff8e1;
          border-left: 4px solid #ffc107;
          padding: 10px 14px;
          margin: 20px 0;
          color: #795548;
          font-style: italic;
        }

        pre {
          background: #272822;
          color: #f8f8f2;
          padding: 12px;
          overflow-x: auto;
          font-size: 15px;
          border-left: 4px solid #2196F3;
          border-radius: 6px;
        }

        .table-wrapper {
          overflow-x: auto;
          margin-top: 12px;
        }

        table {
          min-width: 600px;
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }

        th, td {
          border: 1px solid #ccc;
          padding: 10px;
          text-align: left;
        }

        th {
          background-color: #f5f5f5;
          color: #333;
        }

        img {
          max-width: 100%;
          height: auto;
          margin: 16px 0;
          border-radius: 8px;
        }

        strong {
          color: #000;
        }
      </style>
    </head>
    <body>
      ${htmlContent}
    </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={speakText}
          accessibilityLabel="Read text aloud"
          style={styles.ttsIcon}
        >
        <Image
          source={isSpeaking ? muteIcon : speakerIcon}
          style={styles.iconImage}
          resizeMode="contain"
        />
        </TouchableOpacity>
      </View>

      {(isWebViewLoading || !isConnected) && <ShimmerLoadings />}
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <WebView
          originWhitelist={['*']}
          source={{ html: noteHTML }}
          style={{ height: isWebViewLoading? 0 : hp('90%'), backgroundColor: 'transparent' }}
          onLoadEnd={() => setTimeout(()=> setIsWebViewLoading(false), 500)}
          javaScriptEnabled
          domStorageEnabled
          nestedScrollEnabled
          showsVerticalScrollIndicator={false}
        />
      </ScrollView>
    </View>
  );
};

export default Body;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#ededee',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  ttsIcon: {
    paddingVertical: 8,
  },
  iconImage: {
    width: 28,
    height: 28,
    tintColor: '#2a9d8f',
  },
});

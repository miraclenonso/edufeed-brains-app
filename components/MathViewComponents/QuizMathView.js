import { View, StyleSheet, ActivityIndicator, Text, TouchableWithoutFeedback } from 'react-native';
import React, { useState, useEffect } from 'react';
import { WebView } from 'react-native-webview';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import LottieView from 'lottie-react-native';

export default function QuizMathView({ latex, }) {
  const [webViewHeight, setWebViewHeight] = useState(30);
  const [latexLoading, setLatexLoading] = useState(true);
  const [htmlContent, setHtmlContent] = useState(null);
  const [wordCount, setWordCount] = useState(0);

  const getWordCountFromLatex = (latexStr) => {
    if (!latexStr) return 0;
  
    const cleanStr = latexStr
      .replace(/\\[a-zA-Z]+/g, ' ') // Remove LaTeX commands like \frac, \sqrt
      .replace(/[^a-zA-Z0-9\s]/g, '') // Remove special characters
      .replace(/\s+/g, ' ') // Normalize multiple spaces
      .trim();
  
    return cleanStr ? cleanStr.split(' ').length : 0;
  };
  
  useEffect(() => {
    setWordCount(getWordCountFromLatex(latex));
    console.log(latex);
  }, [latex]);

  useEffect(() => {
    console.log("Updated word count:", wordCount);

    if (wordCount < 6) {
      setWebViewHeight(65);
    } else if (wordCount < 11) {
      setWebViewHeight(70);
    } else if (wordCount < 16) {
      setWebViewHeight(75);
    } else if (wordCount < 21) {
      setWebViewHeight(85);
    } else if (wordCount < 26) {
      setWebViewHeight(95);
    } else if (wordCount < 31) {
      setWebViewHeight(105);
    } else if (wordCount < 36) {
      setWebViewHeight(115);
    } else if (wordCount < 41) {
      setWebViewHeight(140);
    } else if (wordCount < 46) {
      setWebViewHeight(150);
    } else if (wordCount < 51) {
      setWebViewHeight(160);
    } else {
      setWebViewHeight(180);
    } 
  }, [wordCount]);

  useEffect(() => {
    const timer = setTimeout(()=> {
      setHtmlContent(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8"/>
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"/>
            <script id="MathJax-script" async
                    src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js">
            </script>
            <link href="https://fonts.googleapis.com/css2?family=PT+Sans&display=swap" rel="stylesheet">
            <style>
              html, body {
                margin: 0;
                padding: 0;
                width: 100%;
                height: 100%;
                background-color: transparent;
                overflow: hidden;
                font-size: 95%;
                font-family: 'PT Sans';
                display: flex;
                justify-content: flex-start;
                align-items: center;
              }
              .math-wrapper {
                width: 100%;
                height: 100%;
                display: flex;
                justify-content: flex-start;
                align-items: center;
                box-sizing: border-box;
              }
              mjx-container {
                display: inline-block !important;
                width: 100% !important;
                overflow-x: auto !important;
                overflow-y: visible !important;
                color: #313848;
                text-align: left;
                -webkit-overflow-scrolling: touch;
                white-space: normal !important;
                word-break: keep-all !important;
                overflow-wrap: normal !important;
              }
              mjx-container[jax="CHTML"][display="true"] {
                display: inline-block !important;
                width: 100% !important;
                text-align: left;
              }
              mjx-math {
                white-space: normal !important;
              }
              /* Keep spacing adjustments only for line-breaking */
              mjx-mstyle + mjx-mrow, 
              mjx-mrow + mjx-mrow,
              mjx-mo + mjx-mn,
              mjx-mn + mjx-mo {
                margin-top: 0.5em !important;
              }
            </style>
          </head>
          <body>
            <div class="math-wrapper">
              <div id="math">\\[ ${latex} \\]</div>
            </div>
            <script>
              document.addEventListener("DOMContentLoaded", function() {
                if (window.MathJax) {
                  MathJax.typesetPromise().then(() => {
                    const height = document.documentElement.scrollHeight;
                    window.ReactNativeWebView.postMessage(JSON.stringify({
                      height: height,
                      loaded: true
                    }));
                  });
                }
              });
            </script>
          </body>
        </html>
      `);
    }, 200)

    return () => clearTimeout(timer);
  }, [latex]);

  return (
    <View style={styles.mainBG}>
      {latexLoading && (
        <View style={styles.loader}>
          <LottieView
            style={styles.lot}
            source={require('../../lottie/time-loading.json')}
            autoPlay
            loop={true}
          />
          <Text style={styles.loaderText}>Rendering question…</Text>
        </View>
      )}
      {htmlContent && (
        <View style={styles.webViewContainer}>
          <WebView
            originWhitelist={['*']}
            source={{ html: htmlContent }}
            javaScriptEnabled={true}
            style={[styles.webStyle,  { height: latexLoading ? 0 : webViewHeight }]}
            scrollEnabled={false}
            onLoadEnd={() => setLatexLoading(false)}
          />
          {/* Transparent overlay that intercepts all touches */}
          <TouchableWithoutFeedback 
            onPress={() => {}}
            style={styles.overlay}
          >
            <View style={[styles.overlay, { height: webViewHeight }]} />
          </TouchableWithoutFeedback>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  mainBG: {
    width: '100%',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  webViewContainer: {
    width: wp('85%'),
    maxWidth: wp('100%'),
    position: 'relative', // Needed for absolute positioning of overlay
  },
  webStyle: {
    width: '100%',
    backgroundColor: 'transparent',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
  },
  loader: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    marginTop: 5,
    marginBottom: 25,
    alignItems: 'center',
    height: 20,
  },
  loaderText: {
    marginLeft: 4,
    fontSize: wp('3.5%'),
    color: Colors.fontprimary,
    fontFamily: Fonts.secondary,
  },
  lot: {
    height: wp('8%'),
    width: wp('8%'),
  },
});
import { View, StyleSheet, Text, TouchableWithoutFeedback } from 'react-native';
import React, { useState, useEffect } from 'react';
import { WebView } from 'react-native-webview';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import LottieView from 'lottie-react-native';

export default function QuizOptionView({ latex }) {
  const [webViewHeight, setWebViewHeight] = useState(40);
  const [latexLoading, setLatexLoading] = useState(true);
  const [htmlContent, setHtmlContent] = useState(null);

  const handleMessage = (event) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.loaded && data.height) {
        const calculatedHeight = Math.max(data.height + 10, 30); // small padding
        setWebViewHeight(calculatedHeight);
        setLatexLoading(false);
      }
    } catch (error) {
      console.log('Error parsing WebView message:', error);
      setLatexLoading(false);
    }
  };

  const handleLoadEnd = () => {
    setTimeout(() => {
      if (latexLoading) {
        setLatexLoading(false);
      }
    }, 2000);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setHtmlContent(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8"/>
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"/>
            <script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>
            <link href="https://fonts.googleapis.com/css2?family=PT+Sans&display=swap" rel="stylesheet">
            <style>
              html, body {
                margin: 0;
                padding: 0;
                width: 100%;
                background-color: transparent;
                overflow: hidden;
                font-size: 95%;
                font-family: 'PT Sans';
              }
              .math-wrapper {
                width: 100%;
                padding: 4px 6px;
                display: flex;
                justify-content: flex-start;
                align-items: center;
              }
              mjx-container {
                display: inline-block !important;
                width: 100% !important;
                overflow-x: auto !important;
                overflow-y: visible !important;
                color: #313848;
                text-align: left;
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
            </style>
          </head>
          <body>
            <div class="math-wrapper">
              <div id="math">\\[ ${latex} \\]</div>
            </div>
            <script>
              window.MathJax = {
                tex: {
                  inlineMath: [['$', '$'], ['\\\\(', '\\\\)']],
                  displayMath: [['$$', '$$'], ['\\\\[', '\\\\]']]
                },
                startup: {
                  ready: function() {
                    MathJax.startup.defaultReady();
                    MathJax.startup.promise.then(function() {
                      setTimeout(function() {
                        var body = document.body;
                        var html = document.documentElement;
                        var mathWrapper = document.querySelector('.math-wrapper');
                        var mjxContainer = document.querySelector('mjx-container');

                        var height = Math.max(
                          body.scrollHeight,
                          body.offsetHeight,
                          html.scrollHeight,
                          html.offsetHeight,
                          mathWrapper ? mathWrapper.offsetHeight : 0,
                          mjxContainer ? mjxContainer.offsetHeight : 0
                        );

                        if (window.ReactNativeWebView) {
                          window.ReactNativeWebView.postMessage(JSON.stringify({
                            height: height,
                            loaded: true
                          }));
                        }
                      }, 400);
                    });
                  }
                }
              };
            </script>
          </body>
        </html>
      `);
    }, 50);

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
          <Text style={styles.loaderText}>Rendering option…</Text>
        </View>
      )}
      {htmlContent && (
        <View style={styles.webViewContainer}>
          <WebView
            originWhitelist={['*']}
            source={{ html: htmlContent }}
            javaScriptEnabled={true}
            style={[styles.webStyle, { height: latexLoading ? 0 : webViewHeight }]}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            onMessage={handleMessage}
            onLoadEnd={handleLoadEnd}
            domStorageEnabled={false}
            startInLoadingState={false}
            bounces={false}
          />
          <TouchableWithoutFeedback onPress={() => {}} style={styles.overlay}>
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
    width: wp('75%'),
    marginTop: 6,
    maxWidth: wp('100%'),
    position: 'relative',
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

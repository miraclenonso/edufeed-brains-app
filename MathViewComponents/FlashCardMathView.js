import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import React, { useState, useEffect } from 'react';
import { WebView } from 'react-native-webview';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

export default function FlashCardMathView({ latex }) {
  const [webViewHeight, setWebViewHeight] = useState(120);
  const [latexLoading, setLatexLoading] = useState(true);
  const [delayedHtml, setDelayedHtml] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayedHtml(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8"/>
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"/>
            <script id="MathJax-script" async
                    src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js">
            </script>
            <style>
              @font-face {
                font-family: 'MathFont';
                src: local('Inter');
              }
              html, body {
                margin: 0;
                padding: 0;
                width: 100%;
                height: 100%;
                background-color: transparent;
                overflow: hidden;
                display: flex;
                justify-content: center;
                align-items: center;
              }
              .math-wrapper {
                width: 100%;
                height: 100%;
                display: flex;
                justify-content: center;
                align-items: center;
                box-sizing: border-box;
              }
              mjx-container {
                display: inline-block !important;
                width: 100% !important;
                overflow-x: auto !important;
                overflow-y: visible !important;
                font-size: 24px;
                color: #ffffff;
                text-align: center;
                -webkit-overflow-scrolling: touch;
                white-space: normal !important;
                word-break: keep-all !important;
                overflow-wrap: normal !important;
              }
              mjx-container[jax="CHTML"][display="true"] {
                display: inline-block !important;
                width: 100% !important;
                text-align: center;
              }
              mjx-math {
                white-space: normal !important;
                text-align: center !important;
              }
              mjx-mtext {
                text-align: center !important;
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
                    const mathElements = document.querySelectorAll('mjx-math > *');
                    mathElements.forEach(el => {
                      el.style.margin = '0.25em 0';
                    });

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
    }, 150);

    return () => clearTimeout(timer);
  }, [latex]);

  return (
    <View style={styles.mainBG}>
      {latexLoading && (
        <>
         <View style={styles.loader}>
         <ActivityIndicator 
          size="small" 
          color="#ffffff" 
         />
         <Text style={styles.loaderText}>Rendering equation…</Text>
         </View>
        </>
      )}
      {delayedHtml && (
        <WebView
          originWhitelist={['*']}
          source={{ html: delayedHtml }}
          javaScriptEnabled={true}
          style={[styles.webStyle, { height: webViewHeight, opacity: latexLoading ? 0 : 1 }]}
          scrollEnabled={false}
          onMessage={(event) => {
            try {
              const data = JSON.parse(event.nativeEvent.data);
              if (data.height) {
                const newHeight = parseInt(data.height, 10);
                if (!isNaN(newHeight)) {
                  setWebViewHeight(Math.max(newHeight, 120));
                }
              }
            } catch (e) {
              const fallbackHeight = parseInt(event.nativeEvent.data, 10);
              if (!isNaN(fallbackHeight)) {
                setWebViewHeight(Math.max(fallbackHeight, 120));
              }
            }
          }}
          onLoadEnd={() => setLatexLoading(false)}
        />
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
  webStyle: {
    width: wp('70%'),
    maxWidth: 300,
    backgroundColor: 'transparent',
  },
  loader: {
    position: 'absolute',
    alignSelf: 'center',
  },
  loaderText: {
    marginTop: 4,
    fontSize: wp('3.5%'),
    color: '#ffffff',
  },
});
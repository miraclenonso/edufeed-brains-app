import { StyleSheet, Text, View, StatusBar, BackHandler } from 'react-native'
import React, { useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors'
import WebView from 'react-native-webview';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { SafeAreaView } from 'react-native-safe-area-context';

const PrivacyScreen = ({navigation}) => {

    useFocusEffect(
      useCallback(() => {
        const setNavBarColor = async () => {
          try {
            await changeNavigationBarColor(Colors.bgprimary, false); // Or whatever color Home should have
          } catch (error) {
            console.log('Failed to set navigation bar color:', error);
          }
        };

       setNavBarColor();
      }, [])
    );

    //FOR MOVING BACK

    useFocusEffect(
      useCallback(() => {
        const onBackPress = () => {
          navigation.goBack(); // Go back to the previous screen
          return true; // Indicate we handled the back press
        };
        const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
        return () => subscription.remove();
      }, [navigation])
    );

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>EduFeed Brains</title>
    <style>
        /* Inline CSS styles */
        body {
            background-color: #EDEDEE;
            font-family: 'Roboto', sans-serif;
            margin: 0;
            padding: 10px;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            height: 100vh;
            overflow-y: auto;
            box-sizing: border-box;
            position: relative;
            -webkit-user-select: none; /* Safari */
            -moz-user-select: none; /* Firefox */
            -ms-user-select: none; /* IE 10+ */
            user-select: none; /* Standard syntax */
        }
        .note-container {
            background-color: white;
            border-radius: 10px;
            padding: 20px;
            width: 100%;
            max-width: 600px;
            text-align: left;
            position: relative;
            box-sizing: border-box;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            margin: 20px 0;
        }
        h1 {
            color: #333;
            font-size: 1.5em;
            margin-bottom: 0.5em;
            text-align: center;
        }
        p, ul {
            color: #555;
            line-height: 1.6;
            font-size: 1em;
            margin: 0.5em 0;
        }
        ul {
            padding-left: 20px;
        }
        .note-container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-image: url('https://www.transparenttextures.com/patterns/cubes.png');
            opacity: 0.1;
            z-index: -1;
            border-radius: 10px;
        }
        
    </style>
</head>
<body>
  
  <!--START FROM HERE-->
  
    <div class="note-container">
        <h1>Privacy Policy</h1>
        <p><strong>Effective Date:</strong> 16/10/24</p>
        <p>This Privacy Policy explains how <strong>Edufeed Brains</strong> ("we," "our," or "us") collects, uses, shares, and protects information when you use our educational app. We are committed to safeguarding your privacy and protecting your personal information.</p>

        <h2>1. Information We Collect</h2>
        <p>When you use <strong>Edufeed Brains</strong>, we collect the following information:</p>
        
        <h3>a. Personal Information</h3>
        <p>During the Google sign-in process, we collect:</p>
        <ul>
            <li>Email address</li>
            <li>Username</li>
            <li>Class (or educational level)</li>
        </ul>
        <p>We do not collect any other personal information beyond what is provided through your Google account and the information you provide.</p>
        
        <h3>b. Non-Personal Information</h3>
        <p>We automatically collect non-personal information, which may include:</p>
        <ul>
            <li>Device information (e.g., type of device, operating system)</li>
            <li>Log data (e.g., IP address, usage patterns within the app)</li>
            <li>Interaction with features such as notes, videos, quizzes, and forums</li>
        </ul>

        <h2>2. How We Use the Information</h2>
        <p>We use the information collected for the following purposes:</p>
        <ul>
            <li>To provide and enhance your experience with <strong>Edufeed Brains</strong>, including access to notes, videos, quizzes, and forum features.</li>
            <li>To personalize content based on your class or educational level.</li>
            <li>To improve app performance and user experience through usage analysis.</li>
        </ul>

        <h2>3. How We Share Your Information</h2>
        <p>We do not sell, rent, or trade your personal information. However, we may share your information under the following circumstances:</p>
        <ul>
            <li><strong>Service Providers:</strong> We may share data with trusted third-party providers (e.g., hosting services) to help operate the app. These providers are required to maintain the confidentiality of your information.</li>
            <li><strong>Legal Requirements:</strong> We may disclose your information to comply with legal obligations or protect the rights and safety of our users.</li>
        </ul>

        <h2>4. Data Security</h2>
        <p>We employ reasonable security measures to protect your personal information from unauthorized access, alteration, or disclosure. While we strive to use commercially acceptable means to protect your information, we cannot guarantee absolute security.</p>

        <h2>5. Changes to This Privacy Policy</h2>
        <p>We may update this Privacy Policy periodically. When we make changes, we will notify users through the app or email, and the "Effective Date" will be updated. We encourage you to review this policy regularly to stay informed.</p>

        <h2>6. Contact Us</h2>
        <p>If you have any questions or concerns about this Privacy Policy, please contact us at: <strong>edufeedbrains@gmail.com</strong></p>
    </div>

<!--STOP HERE-->

    <script>
       
    </script>
</body>
</html>`;


  return (
    <SafeAreaView style={{flex: 1}}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <WebView source={{html: htmlContent}} style={{flex: 1}}/>
    </SafeAreaView>
  )
}

export default PrivacyScreen

const styles = StyleSheet.create({})
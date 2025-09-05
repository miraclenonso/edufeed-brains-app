import { StyleSheet, Text, View, StatusBar, BackHandler } from 'react-native'
import React, { useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import Colors from '../../themes/colors';
import WebView from 'react-native-webview';
import changeNavigationBarColor from 'react-native-navigation-bar-color';
import { SafeAreaView } from 'react-native-safe-area-context';

const TermsScreen = ({navigation}) => {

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
    <title>EduFeed Brains - Terms and Conditions</title>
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
        .terms-container {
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
        .terms-container::before {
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

    <div class="terms-container">
        <h1>Terms and Conditions</h1>
        <p><strong>Effective Date:</strong> 16/10/2024</p>
        <p>Welcome to <strong>Edufeed Brains</strong>! By accessing and using our educational app, you agree to comply with and be bound by the following terms and conditions. Please read these terms carefully before using our services.</p>

        <h2>1. Acceptance of Terms</h2>
        <p>By downloading, installing, and using <strong>Edufeed Brains</strong>, you agree to these terms. If you do not agree with any part of these terms, you should not use the app.</p>

        <h2>2. User Responsibilities</h2>
        <p>As a user of <strong>Edufeed Brains</strong>, you agree to:</p>
        <ul>
            <li>Provide accurate and up-to-date information during sign-up, including your email, username, and class.</li>
            <li>Use the app solely for educational purposes, including accessing notes, quizzes, videos, and participating in the forum.</li>
            <li>Comply with all applicable laws and regulations while using the app.</li>
        </ul>

        <h2>3. Content Ownership and License</h2>
        <p>All content provided on <strong>Edufeed Brains</strong>, including but not limited to notes, quizzes, videos, and forum posts, is the property of <strong>Edufeed Brains</strong> or its content providers. You are granted a limited, non-exclusive, non-transferable license to access and use this content for personal educational purposes only.</p>
        <p>You may not:</p>
        <ul>
            <li>Copy, reproduce, distribute, or create derivative works based on the content without prior written consent.</li>
            <li>Use the content for commercial purposes.</li>
        </ul>

        <h2>4. User-Generated Content</h2>
        <p>When using the forum or any interactive features, you agree that:</p>
        <ul>
            <li>You are responsible for the content you post, including ensuring that it complies with our community guidelines and local laws.</li>
            <li>You grant <strong>Edufeed Brains</strong> the right to use, modify, and display your content for the purposes of operating the app.</li>
            <li>Your posts may be removed if they violate our guidelines or terms.</li>
        </ul>

        <h2>5. Privacy</h2>
        <p>We value your privacy. By using the app, you agree to the collection and use of your personal data as described in our Privacy Policy.</p>

        <h2>6. Account Termination</h2>
        <p>We reserve the right to suspend or terminate your account at any time if you breach these terms, engage in illegal activities, or engage in behavior harmful to other users.</p>

        <h2>7. Disclaimer of Warranties</h2>
        <p><strong>Edufeed Brains</strong> is provided on an "as is" basis. We make no guarantees or warranties regarding the accuracy, completeness, or reliability of the content. Your use of the app is at your own risk.</p>

        <h2>8. Limitation of Liability</h2>
        <p>To the fullest extent permitted by law, <strong>Edufeed Brains</strong> shall not be liable for any damages arising from your use of the app, including but not limited to direct, indirect, incidental, punitive, or consequential damages.</p>

        <h2>9. Changes to Terms and Conditions</h2>
        <p>We may update these terms from time to time. Any changes will be effective immediately upon posting. Your continued use of the app after changes have been made will constitute your acceptance of the updated terms.</p>

        <h2>10. Governing Law</h2>
        <p>These terms are governed by and construed in accordance with the laws of [Insert Country or State]. Any disputes arising from these terms will be subject to the exclusive jurisdiction of the courts in Nigeria.</p>

        <h2>11. Contact Us</h2>
        <p>If you have any questions or concerns regarding these terms, please contact us at: <strong>edufeedbrains@gmail.com</strong></p>
    </div>

</body>
</html>`;

  return (
    <SafeAreaView style={{flex: 1}}>
      <StatusBar backgroundColor={Colors.bgprimary} barStyle={"dark-content"}/>
      <WebView source={{ html: htmlContent }} style={{flex: 1}}/>
    </SafeAreaView>
  )
}

export default TermsScreen

const styles = StyleSheet.create({})
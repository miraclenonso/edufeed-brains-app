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
            color: #555;
            max-width: 600px;
            text-align: left;
            position: relative;
            box-sizing: border-box;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            margin: 20px 0;
        }
        h1, h2, h3, h4 {
            color: #333;
            font-size: 1.4em;
            margin-bottom: 0.5em;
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
        <!-- wp:heading -->
<h2 class="wp-block-heading">Privacy Policy</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>This Privacy Policy describes how your personal information is collected, used, and shared when you use the Edufeed Brains App ("the App").</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">1. Contact Information and Effective Date</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p><strong>App Name:</strong> Edufeed Brains App<br><strong>Company Name:</strong> Edufeed Brains LLP<br><strong>Contact Email:</strong> contactedufeedbrains@gmail.com<br><strong>Effective Date:</strong> September 24, 2025</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">2. Information We Collect</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>When you use the App, we collect information that helps us provide and improve our services to you.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p><strong>Personal Information You Provide Directly:</strong></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>When you create an account using the "Continue with Google" option, we collect the following information from your Google account:</p>
<!-- /wp:paragraph -->

<!-- wp:list -->
<ul class="wp-block-list"><!-- wp:list-item -->
<li>Your username</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Your profile picture</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Your email address</li>
<!-- /wp:list-item --></ul>
<!-- /wp:list -->

<!-- wp:paragraph -->
<p>Additionally, when you complete your profile, you provide us with:</p>
<!-- /wp:paragraph -->

<!-- wp:list -->
<ul class="wp-block-list"><!-- wp:list-item -->
<li>Your chosen username</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Your gender (male/female)</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Your educational level</li>
<!-- /wp:list-item --></ul>
<!-- /wp:list -->

<!-- wp:paragraph -->
<p><strong>Other Information We Collect:</strong></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>The App tracks your performance in exam practices, but not your overall progress or time spent on lessons. We collect and store your exam practice results, which include:</p>
<!-- /wp:paragraph -->

<!-- wp:list {"ordered":true} -->
<ol class="wp-block-list"><!-- wp:list-item -->
<li>Your score and other analysis</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Questions you got right and failed and more result analysis.</li>
<!-- /wp:list-item --></ol>
<!-- /wp:list -->

<!-- wp:paragraph -->
<p><strong>We do not collect any of the following for now:</strong></p>
<!-- /wp:paragraph -->

<!-- wp:list {"ordered":true} -->
<ol class="wp-block-list"><!-- wp:list-item -->
<li>Device information (e.g., unique device identifiers)</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Crash logs or usage statistics</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Data from your camera, microphone, or photo gallery</li>
<!-- /wp:list-item --></ol>
<!-- /wp:list -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">3. How We Use Your Information</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>We use the information we collect for the following purposes:</p>
<!-- /wp:paragraph -->

<!-- wp:list {"ordered":true} -->
<ol class="wp-block-list"><!-- wp:list-item -->
<li><strong>Authentication: </strong>To authenticate you and grant you access to the App's features.</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Personalization:</strong> To show you relevant exam practice content based on your educational level and gender.</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Performance Tracking:</strong> To show you your results after completing an exam practice, so you can track your performance.</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><strong>Communication:</strong> To contact you via your email address for account-related purposes or support.</li>
<!-- /wp:list-item --></ol>
<!-- /wp:list -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">4. Third-Party Services and Advertising</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>The Edufeed Brains App does not use any third-party services for analytics or other functions.<br>However, the App does display advertisements to support its services. We use Google AdMob to serve these ads. Google AdMob may collect and use information about your app usage and device to serve personalized ads. For more information on how Google handles your data, please see the Google Ads Privacy Policy.</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">5. Children's Privacy</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>The Edufeed Brains App is intended for a general audience of students who are preparing for admission exams. It is not specifically targeted at children under the age of 13.<br>If you are a parent or guardian and become aware that your child has provided us with personal information without your consent, please contact us at contactedufeedbrains@gmail.com, and we will take the necessary steps to remove that information and terminate the child's account.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">6. Data Security</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>We are committed to protecting your data. Your personal information is stored securely in our database. Access to this data is restricted. It can only be accessed by you and by authorized personnel at Edufeed Brains LLP to maintain and operate the service. While we take reasonable measures to protect your data, please be aware that no method of transmission over the internet is 100% secure.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">7. Your Rights and Choices</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>You have the right to control your personal information within the App. You can edit some of your profile information, such as your name, using the in-app features.<br>For requests related to unique values like your username and email address, or for a full deletion of your account and all associated data, you must contact us directly at contactedufeedbrains@gmail.com. We will respond to your request within a reasonable timeframe.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">8. Changes to This Privacy Policy</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. We advise you to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>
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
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
        .terms-container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0.1;
            z-index: -1;
            border-radius: 10px;
        }
    </style>
</head>
<body>

    <div class="terms-container">
      <!-- wp:paragraph -->
<h3>Terms and Condition</h3>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>These Terms and Conditions ("Terms") constitute a legally binding agreement between you ("User" or "you") and Edufeed Brains LLP ("Company," "we," "us," or "our") concerning your access to and use of the Edufeed Brains App (the "App").</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>By accessing or using the App, you agree that you have read, understood, and agree to be bound by these Terms. If you do not agree with all of these Terms, then you are expressly prohibited from using the App and you must discontinue use immediately.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">1. Intellectual Property Rights</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>The App, including all of its content, features, and functionality (including but not limited to all notes, text, and graphics) are owned by Edufeed Brains LLP, with the exception of the public domain materials.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>The exam practice questions are sourced from public domain materials. While we do not claim ownership of these public domain materials, the compilation, arrangement, and presentation of this content within the App are our property. The notes and other content formed by us are our property.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>You are granted a limited, non-exclusive, non-transferable license to access and use the App for your personal, non-commercial use only.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">2. Prohibited Conduct</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>You agree not to use the App for any purpose that is unlawful or prohibited by these Terms. Prohibited conduct includes, but is not limited to:</p>
<!-- /wp:paragraph -->

<!-- wp:list {"ordered":true} -->
<ol class="wp-block-list"><!-- wp:list-item -->
<li>Attempting to gain unauthorized access to the App's database or systems.</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Using the App to transmit spam, viruses, or any other harmful code.</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Copying, reproducing, or distributing any content from the App without our express written permission.</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Using the App for any commercial purpose.</li>
<!-- /wp:list-item --></ol>
<!-- /wp:list -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p><strong>No User-Generated Content:</strong> The App currently does not allow users to upload, submit, or create any user-generated content.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">3. Disclaimer of Warranties</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>The App is provided on an "as is" and "as available" basis. While we have made every effort to ensure the accuracy of the exam questions, answers, and explanations, we cannot guarantee that they are entirely free of errors. You acknowledge that any reliance on the information provided in the App is at your own risk.<br>To the fullest extent permitted by law, we disclaim all warranties, express or implied, including, but not limited to, the implied warranties of merchantability, fitness for a particular purpose, and non-infringement.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">4. Limitation of Liability</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>In no event shall Edufeed Brains LLP, its directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the App, even if we have been advised of the possibility of such damages.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">5. Account Termination</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>We reserve the right to suspend or terminate your account and your access to the App at our sole discretion, without notice or liability, for any violation of these Terms. While the App does not currently have features for user-to-user interaction, any misuse of the App, including but not limited to fraudulent activity or unauthorized access, may result in account termination.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">6. Governing Law</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>These Terms and your use of the App shall be governed by and construed in accordance with the laws of Nigeria, without regard to its conflict of law principles.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">7. Changes to Terms</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will notify you of any changes by posting the new Terms on this page. Your continued use of the App after any such changes constitutes your acceptance of the new Terms.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">8. Contact Us</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>If you have any questions about these Terms, please contact us at:<br>Email: <strong>contactedufeedbrains@gmail.com</strong></p>
<!-- /wp:paragraph -->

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
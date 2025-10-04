import { StyleSheet, Share, Linking, Text, View, Image, TouchableOpacity, ToastAndroid } from 'react-native';
import React from 'react';
import Fonts from '../../../themes/font';
import Colors from '../../../themes/colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import call from 'react-native-phone-call';
import { openComposer } from 'react-native-email-link';

const Sections = ({navigation}) => {

  //FOR SENDING EMAIL 
  
  const sendEmail = () => {
    openComposer({
      to: 'contactedufeedbrains@gmail.com',
      subject: 'Contact Edufeed Brains App',
      body: 'Hello,\n\nI would like to get in touch regarding...\n\n[Write your message here]\n\nThanks,',
    }).catch(err => {
      console.error('Email error:', err);
      ToastAndroid.show("No email app found", ToastAndroid.SHORT);
    });
  };

  //FOR MAKING CALL

  const makePhoneCall = () => {
    const args = {
      number: '+2349165873475', 
      prompt: true,
      skipCanOpen: true
    };
  
    call(args).catch((err) => {
      console.error('Call error:', err);
      ToastAndroid.show("Unable to make call", ToastAndroid.SHORT);
    });
  };

  //FOR SHARING APP

  const shareApp = async () => {
  try {
    const result = await Share.share({
      message: 'Check out this awesome educational app! Download it here: https://play.google.com/store/apps/details?id=com.edufeedbrains.app',
    });

    if (result.action === Share.sharedAction) {
      if (result.activityType) {
        // Shared with activity type of result.activityType (iOS)
      } else {
        // Shared
      }
    } else if (result.action === Share.dismissedAction) {
      // Dismissed
    }
  } catch (error) {
    ToastAndroid.show('Error sharing the app', ToastAndroid.SHORT);
  }
};

  return (
    <View style={styles.mainBG}>

      {/* SECTION 1 */}

      <View style={styles.sectionUI}>
        <TouchableOpacity onPress={()=> navigation.navigate("ProfileScreen")} style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../../assets/images/ProfileIcons/profile-icon.png')} />
          <Text style={styles.sectionText}>View Profile</Text>
          <Image style={styles.arrowIcon} source={require('../../../assets/images/OtherIcons/right-arrow.png')} />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity onPress={()=> navigation.navigate("NotificationScreen", {fromMenu: "YES"})} style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../../assets/images/OtherIcons/notification-2.png')} />
          <Text style={styles.sectionText}>Notification</Text>
          <Image style={styles.arrowIcon} source={require('../../../assets/images/OtherIcons/right-arrow.png')} />
        </TouchableOpacity>
      </View>

      {/* SECTION 2 */}

      <View style={styles.sectionUI}>
        <TouchableOpacity onPress={()=> navigation.navigate("PrivacyScreen")} style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../../assets/images/OtherIcons/privacy-policy.png')} />
          <Text style={styles.sectionText}>Privacy Policy</Text>
          <Image style={styles.arrowIcon} source={require('../../../assets/images/OtherIcons/right-arrow.png')} />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity onPress={()=> navigation.navigate("TermsScreen")} style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../../assets/images/OtherIcons/tandc.png')} />
          <Text style={styles.sectionText}>Terms & Conditions</Text>
          <Image style={styles.arrowIcon} source={require('../../../assets/images/OtherIcons/right-arrow.png')} />
        </TouchableOpacity>
      </View>

      {/* SECTION 3 */}

      <View style={styles.sectionUI}>

        <TouchableOpacity onPress={makePhoneCall} style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../../assets/images/ProfileIcons/phone.png')} />
          <Text style={styles.sectionText}>Call us</Text>
          <Image style={styles.arrowIcon} source={require('../../../assets/images/OtherIcons/right-arrow.png')} />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity onPress={sendEmail} style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../../assets/images/ProfileIcons/email.png')} />
          <Text style={styles.sectionText}>Send an email</Text>
          <Image style={styles.arrowIcon} source={require('../../../assets/images/OtherIcons/right-arrow.png')} />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity onPress={shareApp} style={styles.sectionRow}>
          <Image style={styles.icon} source={require('../../../assets/images/OtherIcons/share-icon.png')} />
          <Text style={styles.sectionText}>Share App</Text>
          <Image style={styles.arrowIcon} source={require('../../../assets/images/OtherIcons/right-arrow.png')} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Sections;

const styles = StyleSheet.create({
  mainBG: {
    marginTop: wp('10%'),
  },
  sectionUI: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    paddingVertical: wp('4%'),
    paddingHorizontal: wp('4%'),
    marginBottom: wp('3%'),
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: wp('2%'),
  },
  icon: {
    width: wp('5.5%'),
    height: wp('5.5%'),
    tintColor: Colors.fontprimary,
    marginRight: wp('4%'),
  },
  sectionText: {
    flex: 1,
    fontSize: wp('4.3%'),
    fontFamily: Fonts.secondary,
    color: Colors.fontprimary,
  },
  arrowIcon: {
    width: wp('4.5%'),
    height: wp('4.5%'),
    tintColor: '#CDCDCD',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: wp('1.5%'),
    marginLeft: wp('10%'), // slight indent to align with text
  },
});
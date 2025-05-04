import { StyleSheet, Text, View, ScrollView, Image, ActivityIndicator } from 'react-native';
import React, { useState } from 'react';
import Colors from '../../themes/colors';
import Fonts from '../../themes/font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Body = () => {
  return (
    <View style={styles.mainBG}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.titleTXT}>New Course Material Available</Text>
        <ImageWithPlaceholder uri="https://iili.io/2nHLjkX.jpg" />
        <View style={styles.timeUI}>
          <Image style={styles.timeIcon} source={require("../../images/clock-icon.png")}/>
          <Text style={styles.timeTxt}>3 sec ago</Text>
        </View>
        <Text style={styles.mainBodyTxt}>
          {"Your Math 101 lecturer has just uploaded a fresh batch of learning materials to help guide you through this week's lectures. The content includes detailed explanations, solved examples, and extra resources to deepen your understanding of the current module.\n\nIt's highly recommended that you go through the material before the next class session. Doing so will not only give you a solid head start but also help you participate more confidently in class discussions and activities.\n\nTap here to view the documents and download them for offline access. Make sure to take notes and prepare any questions you might have — this is your chance to stay ahead and make the most out of your study time."}
        </Text>
        <Text style={styles.mainBodyTxt}>
          {"Your Math 101 lecturer has just uploaded a fresh batch of learning materials to help guide you through this week's lectures. The content includes detailed explanations, solved examples, and extra resources to deepen your understanding of the current module.\n\nIt's highly recommended that you go through the material before the next class session. Doing so will not only give you a solid head start but also help you participate more confidently in class discussions and activities.\n\nTap here to view the documents and download them for offline access. Make sure to take notes and prepare any questions you might have — this is your chance to stay ahead and make the most out of your study time."}
        </Text>
      </ScrollView>
    </View>
  );
};

const ImageWithPlaceholder = ({ uri }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Handle error if image fails to load
  const handleError = () => {
    setError(true); // Mark as error, but still keep loading spinner
  };

  return (
    <View style={styles.imageWrapper}>
      {/* Show loading indicator while image is loading */}
      {loading && !error && (
        <ActivityIndicator
          size="large"
          color="orange"
          style={styles.loadingIndicator}
        />
      )}
      {/* Show loading indicator in case of error */}
      {error && (
        <ActivityIndicator
          size="large"
          color="orange"
          style={styles.loadingIndicator}
        />
      )}
      <Image
        source={{ uri }}
        style={styles.imageUI}
        onLoad={() => setLoading(false)}  // Image loaded successfully
        onError={handleError}  // Error loading image
      />
    </View>
  );
};

export default Body;

const styles = StyleSheet.create({
  mainBG: {
    flex: 1,
    marginTop: wp('5%'),
  },
  titleTXT: {
    color: Colors.fontprimary,
    fontFamily: Fonts.primary,
    fontSize: wp('5%'),
  },
  mainBodyTxt: {
    color: Colors.fontprimary,
    fontFamily: Fonts.secondary,
    fontSize: wp('4%'),
    marginTop: wp('6%'),
    paddingHorizontal: "1%",
  },
  imageWrapper: {
    width: '100%',
    height: wp('40%'), // Adjust image height as needed
    borderRadius: 10,
    backgroundColor: '#E0E0E0', // Grey background while loading
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: wp('5%'),
    position: 'relative',  // Make sure the container can hold absolutely positioned elements
  },
  imageUI: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 10,
  },
  loadingIndicator: {
    position: 'absolute', // Absolutely position it in the center of the image
    top: '50%',
    left: '50%',
    marginLeft: -25, // Half the width of the ActivityIndicator to center it
    marginTop: -25, // Half the height of the ActivityIndicator to center it
  },
  errorText: {
    color: 'red',
    fontSize: wp('4%'),
    fontFamily: Fonts.primary,
    textAlign: 'center',
  },
  timeTxt: {
        color: Colors.fontprimary,
        fontFamily: Fonts.secondary,
        fontSize: wp("3.5%"),
        opacity: 0.6,
        marginLeft: 4,
    },
    timeUI: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: wp("3%"),
        marginLeft: wp("1%"),
    },
    timeIcon: {
        width: wp("3.5%"),
        height: wp("3.5%"),
        resizeMode: 'contain',
        opacity: 0.6,
        tintColor: Colors.fontsecondary,
    },
});

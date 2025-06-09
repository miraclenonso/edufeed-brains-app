import React, { useState } from "react";
import {
  View,
  Image,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
} from "react-native";
import Swiper from "react-native-swiper";
import Colors from "../../themes/colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const { width } = Dimensions.get("window");

const images = [
  "https://iili.io/2nHLjkX.jpg",
  "https://iili.io/2nHLjkX.jpg",
  "https://iili.io/2nHLjkX.jpg",
  "https://iili.io/2nHLjkX.jpg",
];

const ImageSliderSenior = () => {
  return (
    <View style={styles.sliderWrapper}>
      <Swiper
        autoplay
        autoplayTimeout={3}
        dotStyle={styles.dot}
        activeDotStyle={styles.activeDot}
        containerStyle={styles.swiperContainer}
      >
        {images.map((image, index) => (
          <ImageWithPlaceholder key={index} uri={image} />
        ))}
      </Swiper>
    </View>
  );
};

const ImageWithPlaceholder = ({ uri }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(false);

  const handleError = () => {
    if (!retry) {
      setRetry(true); // Try loading the image once more
      setTimeout(() => setLoading(true), 500); // Small delay before retrying
    } else {
      setError(true); // If retry fails, mark it as an error
      setLoading(false);
    }
  };

  return (
    <View style={styles.imageWrapper}>
      {(loading || error) && (
        <View style={styles.placeholder}>
          <ActivityIndicator size="small" color="#888" />
        </View>
      )}
      {!error && (
        <Image
          source={{ uri }}
          style={styles.image}
          onLoad={() => setLoading(false)}
          onError={handleError}
        />
      )}
    </View>
  );
};

export default ImageSliderSenior;

const styles = StyleSheet.create({
  sliderWrapper: {
    height: 210, // Total height for image + space for dots
    width: "100%",
    alignSelf: "center",
    marginTop: 20,
  },
  swiperContainer: {
    paddingBottom: 20, // 👈 Fix the gap between image and dots
  },
  imageWrapper: {
    width: "100%",
    height: 160, // Fixed height for the image
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#E0E0E0", // Light gray background while loading
    justifyContent: "center",
    alignItems: "center",
  },
  placeholder: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E0E0E0",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  dot: {
    backgroundColor: "#F5F5F5",
    width: wp("18%"),
    height: 5,
    borderRadius: 4,
  },
  activeDot: {
    backgroundColor: "white",
    width: wp("18%"),
    height: 5,
    borderRadius: 5,
  },
});
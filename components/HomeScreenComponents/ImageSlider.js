import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
  Image,
} from "react-native";
import Swiper from "react-native-swiper";
import Colors from "../../themes/colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

const { width } = Dimensions.get("window");

// Calculate heights based on original fixed values (210 and 160) proportionally
const IMAGE_ASPECT_RATIO = 160 / width; // Original height was 160 for full width
const imageHeight = width * IMAGE_ASPECT_RATIO;
const containerHeight = imageHeight + 50; // Original total height was 210 (160 + 50 for dots)

const ImageSlider = () => {
  const [images, setImages] = useState([]);
  const [isFocused, setIsFocused] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const timeout = setTimeout(() => setIsFocused(true), 100);
      return () => {
        clearTimeout(timeout);
        setIsFocused(false);
      };
    }, [])
  );

  useEffect(() => {
    const loadSliderImages = async () => {
      try {
        const data = await AsyncStorage.getItem("exam_slider");
        if (data) {
          const parsed = JSON.parse(data);
          const extractedImages = parsed.map((item) => item.image_url);
          setImages(extractedImages.slice(0, 4));
        }
      } catch (err) {
        console.error("❌ Failed to load images from AsyncStorage:", err);
      }
    };

    loadSliderImages();
  }, []);

  return (
    <View style={[styles.sliderWrapper, { height: containerHeight }]}>
      <Swiper
        autoplay={isFocused && images.length > 0}
        autoplayTimeout={3}
        scrollEnabled={isFocused}
        removeClippedSubviews={false}
        dotStyle={styles.dot}
        activeDotStyle={styles.activeDot}
        containerStyle={styles.swiperContainer}
        height={imageHeight}
      >
        {images.length > 0
          ? images.map((image, index) => (
              <ImageWithPlaceholder key={index} uri={image} />
            ))
          : [0, 1, 2, 3].map((_, index) => (
              <View
                key={`placeholder-${index}`}
                style={[styles.imageWrapper, { height: imageHeight }]}
              >
                <ActivityIndicator size="small" color="#888" />
              </View>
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
      setRetry(true);
      setTimeout(() => setLoading(true), 500);
    } else {
      setError(true);
      setLoading(false);
    }
  };

  return (
    <View style={[styles.imageWrapper, { height: imageHeight }]}>
      {(loading || error) && (
        <View style={styles.placeholder}>
          <ActivityIndicator size="small" color="#888" />
        </View>
      )}
      {!error && (
        <Image
          key={`${uri}-${Date.now()}`}
          style={styles.image}
          source={{ uri }}
          resizeMode="cover"
          onLoad={() => setLoading(false)}
          onError={handleError}
          fadeDuration={0}
        />
      )}
    </View>
  );
};

export default ImageSlider;

const styles = StyleSheet.create({
  sliderWrapper: {
    width: "100%",
    alignSelf: "center",
    marginTop: 20,
  },
  swiperContainer: {
    paddingBottom: 20,
  },
  imageWrapper: {
    width: "100%",
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#E0E0E0",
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
    ...StyleSheet.absoluteFillObject,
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

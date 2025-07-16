import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

const ShimmerLoading = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <View style={styles.container}>
      {/* Shimmer for the counter */}
      <ShimmerPlaceHolder
        style={styles.shimmerCounter}
        autoRun={true}
        visible={!isLoading}
        duration={900}
        shimmerColors={['#ebebeb', '#d7d7d7', '#ebebeb']}
        LinearGradient={LinearGradient}
      >
        {/* This would be your actual content when loaded */}
        <View style={[styles.shimmerCounter, { backgroundColor: 'transparent' }]} />
      </ShimmerPlaceHolder>
    </View>
  );
};

export default ShimmerLoading;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  shimmerCounter: {
    width: wp("85%"),
    height: 100,
    borderRadius: 20,
    marginBottom: 20,
    marginTop: 5,
  },
});
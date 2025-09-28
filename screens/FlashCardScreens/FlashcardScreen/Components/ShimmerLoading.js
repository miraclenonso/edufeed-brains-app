import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';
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

      {/* Shimmer for the card */}
      <ShimmerPlaceHolder
        style={styles.shimmerCard}
        autoRun={true}
        visible={!isLoading}
        duration={900}
        shimmerColors={['#ebebeb', '#d7d7d7', '#ebebeb']}
        LinearGradient={LinearGradient}
      >
        {/* This would be your actual content when loaded */}
        <View style={[styles.shimmerCard, { backgroundColor: 'transparent' }]} />
      </ShimmerPlaceHolder>
    </View>
  );
};

export default ShimmerLoading;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  shimmerCard: {
    width: width * 0.85,
    height: height * 0.65,
    borderRadius: 24,
    marginBottom: 20,
    marginTop: 50,
  },
  shimmerCounter: {
    width: width * 0.3,
    height: 45,
    borderRadius: 20,
    marginBottom: 20,
    marginTop: 5,
  },
});
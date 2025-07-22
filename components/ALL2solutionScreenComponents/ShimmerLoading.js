import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const { width } = Dimensions.get('window');

const ShimmerLoading = () => {
  const shimmerColorSet = ['#ebebeb', '#d7d7d7', '#ebebeb'];

  return (
    <View style={styles.container}>
      {/* Simulated math block */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        shimmerColors={shimmerColorSet}
        style={styles.mathBlock}
        autoRun
      />

      {/* Simulated text lines */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        shimmerColors={shimmerColorSet}
        style={styles.textLine}
        autoRun
      />
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        shimmerColors={shimmerColorSet}
        style={styles.textLine}
        autoRun
      />
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        shimmerColors={shimmerColorSet}
        style={[styles.textLine, { width: wp('50%') }]}
        autoRun
      />
    </View>
  );
};

export default ShimmerLoading;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  mathBlock: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    marginBottom: 30,
  },
  textLine: {
    width: '100%',
    height: 20,
    borderRadius: 8,
    marginBottom: 15,
  },
});

import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

const { width } = Dimensions.get('window');

const ShimmerLoading2 = () => {
  const shimmerColorSet = ['#ebebeb', '#d7d7d7', '#ebebeb'];

  return (
    <View style={styles.container}>

      {/* Question number */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        shimmerColors={shimmerColorSet}
        style={styles.number}
        autoRun
      />

      {/* Question Title */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        shimmerColors={shimmerColorSet}
        style={styles.title}
        autoRun
      />

      {/* Options */}
      {[...Array(4)].map((_, i) => (
        <ShimmerPlaceHolder
          key={i}
          LinearGradient={LinearGradient}
          shimmerColors={shimmerColorSet}
          style={styles.option}
          autoRun
        />
      ))}
    </View>
  );
};

export default ShimmerLoading2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 28, 
  },
  number: {
    width: '20%',
    height: 20,
    borderRadius: 10,
    marginBottom: 25,
  },
  title: {
    width: '100%',
    height: 40,
    borderRadius: 10,
    marginBottom: 25,
  },
  option: {
    width: '90%',
    height: 30,
    borderRadius: 10,
    marginBottom: 25,
  },
});

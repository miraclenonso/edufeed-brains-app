// components/AutoImage.js
import React, { useEffect, useState } from 'react';
import { View, Image, Text, ActivityIndicator, StyleSheet } from 'react-native';

const AutoImage = ({ uri }) => {

  return (
    <View>
      <Image
        source={{ uri }}
        style={{height: 300, width: "100%"}}
        onLoadEnd={() => setLoading(false)}
      />
    </View>
  );
};

export default AutoImage;

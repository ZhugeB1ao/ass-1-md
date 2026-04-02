import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

const Avatar = ({ source, size = 40 }) => {
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      <Image 
        source={source} 
        style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ddd',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#eee',
  },
  image: {
    resizeMode: 'cover',
  },
});

export default Avatar;

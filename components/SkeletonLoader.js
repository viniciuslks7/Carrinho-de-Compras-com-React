import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';

export default function SkeletonLoader() {
  const animatedValue = new Animated.Value(0);

  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <View style={styles.container}>
      {[1, 2, 3, 4].map((item) => (
        <View key={item} style={styles.card}>
          <Animated.View style={[styles.imageSkeleton, { opacity }]} />
          <View style={styles.cardContent}>
            <Animated.View style={[styles.titleSkeleton, { opacity }]} />
            <Animated.View style={[styles.priceSkeleton, { opacity }]} />
            <Animated.View style={[styles.buttonSkeleton, { opacity }]} />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 3,
  },
  cardContent: {
    padding: 16,
  },
  imageSkeleton: {
    width: '100%',
    height: 200,
    backgroundColor: '#e0e0e0',
  },
  titleSkeleton: {
    width: '70%',
    height: 20,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 12,
  },
  priceSkeleton: {
    width: '40%',
    height: 24,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 16,
  },
  buttonSkeleton: {
    width: '100%',
    height: 44,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
  },
});

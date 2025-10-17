import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const SplashScreen = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 10,
        friction: 3,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 2500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [
              { scale: scaleAnim },
              { translateY: slideAnim }
            ]
          }
        ]}
      >
        <Text style={styles.mainTitle}>ART & STYLE</Text>
        <Text style={styles.barberTitle}>BARBER</Text>
        <Text style={styles.subtitle}>Estilo urbano • Cortes premium • Arte callejero</Text>
        
        <View style={styles.loadingContainer}>
          <View style={styles.loadingBar}>
            <Animated.View 
              style={[
                styles.loadingProgress,
                {
                  transform: [{ scaleX: progressWidth }],
                }
              ]} 
            />
          </View>
        </View>
      </Animated.View>
      
      {/* Elementos de estilo graffiti */}
      <View style={styles.graffitiElement1} />
      <View style={styles.graffitiElement2} />
      <View style={styles.graffitiElement3} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  content: {
    alignItems: 'center',
    padding: 20,
    zIndex: 2,
  },
  mainTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: -5,
    letterSpacing: 4,
    textShadowColor: '#ff3366',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  barberTitle: {
    fontSize: 52,
    fontWeight: '900',
    color: '#33ccff',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 3,
    textShadowColor: '#ff3366',
    textShadowOffset: { width: -2, height: 2 },
    textShadowRadius: 0,
  },
  subtitle: {
    fontSize: 14,
    color: '#cccccc',
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: '300',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  loadingContainer: {
    marginTop: 40,
    width: width * 0.7,
  },
  loadingBar: {
    height: 6,
    backgroundColor: '#333333',
    borderRadius: 3,
    overflow: 'hidden',
  },
  loadingProgress: {
    height: '100%',
    backgroundColor: '#ff3366',
    borderRadius: 3,
    width: '100%',
  },
  graffitiElement1: {
    position: 'absolute',
    top: 100,
    left: 30,
    width: 80,
    height: 80,
    borderWidth: 4,
    borderColor: '#33ccff',
    transform: [{ rotate: '45deg' }],
    opacity: 0.3,
  },
  graffitiElement2: {
    position: 'absolute',
    bottom: 120,
    right: 40,
    width: 60,
    height: 60,
    borderWidth: 3,
    borderColor: '#ff3366',
    borderRadius: 30,
    opacity: 0.3,
  },
  graffitiElement3: {
    position: 'absolute',
    top: 200,
    right: 60,
    width: 40,
    height: 40,
    borderWidth: 2,
    borderColor: '#00ff99',
    transform: [{ rotate: '-15deg' }],
    opacity: 0.3,
  },
});

export default SplashScreen;
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  Easing,
} from 'react-native';
import styles from './styles/SplashStyles';

const SplashScreen: React.FC = () => {
  // ---- Logo animations ----
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // ---- Background blob animations ----
  // Circle 1 (large green): gentle scale + opacity pulse
  const c1Scale = useRef(new Animated.Value(1)).current;
  const c1Opacity = useRef(new Animated.Value(0.24)).current;

  // Circle 2 (medium blue): opposite timing
  const c2Scale = useRef(new Animated.Value(1)).current;
  const c2Opacity = useRef(new Animated.Value(0.18)).current;

  useEffect(() => {
    // --- Logo entrance ---
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
        easing: Easing.out(Easing.ease),
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
        easing: Easing.out(Easing.ease),
      }),
    ]).start();

    // --- Logo top-right dot pulse ---
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.4,
          duration: 700,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
      ]),
    ).start();

    // --- Circle 1 (big green): slow breathe ---
    const circle1Scale = Animated.loop(
      Animated.sequence([
        Animated.timing(c1Scale, {
          toValue: 1.15,
          duration: 3000,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
        Animated.timing(c1Scale, {
          toValue: 0.9,
          duration: 3000,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
      ]),
    );

    const circle1Opacity = Animated.loop(
      Animated.sequence([
        Animated.timing(c1Opacity, {
          toValue: 0.35,
          duration: 2500,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
        Animated.timing(c1Opacity, {
          toValue: 0.24,
          duration: 2500,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
      ]),
    );

    // --- Circle 2 (blue): offset timing ---
    const circle2Scale = Animated.loop(
      Animated.sequence([
        Animated.timing(c2Scale, {
          toValue: 1.08,
          duration: 3500,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
        Animated.timing(c2Scale, {
          toValue: 0.92,
          duration: 3500,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
      ]),
    );

    const circle2Opacity = Animated.loop(
      Animated.sequence([
        Animated.timing(c2Opacity, {
          toValue: 0.28,
          duration: 3000,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
        Animated.timing(c2Opacity, {
          toValue: 0.18,
          duration: 3000,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
      ]),
    );

    // Start all blob animations
    circle1Scale.start();
    circle1Opacity.start();
    circle2Scale.start();
    circle2Opacity.start();

    return () => {
      // Cleanup on unmount
      circle1Scale.stop();
      circle1Opacity.stop();
      circle2Scale.stop();
      circle2Opacity.stop();
    };
  }, [fadeAnim, scaleAnim, pulseAnim, c1Scale, c1Opacity, c2Scale, c2Opacity]);

  return (
    <View style={styles.container}>
      {/* Animated background blobs */}
      <Animated.View
        style={[
          styles.circle1,
          {
            transform: [{ scale: c1Scale }],
            opacity: c1Opacity,
          },
        ]}
      />
      <Animated.View
        style={[
          styles.circle2,
          {
            transform: [{ scale: c2Scale }],
            opacity: c2Opacity,
          },
        ]}
      />

      {/* Main content (above blobs) */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Logo Circle with glow */}
        <View style={styles.logoGlow} />
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>P</Text>
          <Animated.View
            style={[styles.pulseDot, { transform: [{ scale: pulseAnim }] }]}
          />
        </View>

        {/* App Name */}
        <Text style={styles.appName}>Pliē</Text>
        <Text style={styles.tagline}>Discover the rhythm around you</Text>

        {/* Loading Dots */}
        <View style={styles.dotsContainer}>
          <Animated.View
            style={[
              styles.dot,
              {
                opacity: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.3, 1],
                }),
              },
            ]}
          />
          <Animated.View
            style={[
              styles.dot,
              {
                opacity: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.5, 1],
                }),
              },
            ]}
          />
          <Animated.View
            style={[
              styles.dot,
              {
                opacity: fadeAnim,
              },
            ]}
          />
        </View>
      </Animated.View>
    </View>
  );
};

export default SplashScreen;

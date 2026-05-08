import { StyleSheet } from 'react-native';
import { scale, verticalScale } from '../../utils/scaling';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D1117',
    justifyContent: 'center',
    alignItems: 'center',
  },
  /* ---- Background Blobs ---- */
  circle1: {
    position: 'absolute',
    width: scale(420),
    height: scale(420),
    borderRadius: scale(210),
    // Soft green glow, clearly visible over dark bg
    backgroundColor: 'rgba(33, 211, 147, 0.24)',
    top: '5%',
    alignSelf: 'center',
  },
  circle2: {
    position: 'absolute',
    width: scale(340),
    height: scale(340),
    borderRadius: scale(170),
    // Soft blue glow, clearly visible
    backgroundColor: 'rgba(96, 165, 250, 0.18)',
    bottom: '8%',
    right: '-18%',
  },
  /* ---- Main content ---- */
  content: {
    alignItems: 'center',
    zIndex: 1, // above background blobs
  },
  logoContainer: {
    width: scale(100),
    height: scale(100),
    borderRadius: scale(30),
    backgroundColor: '#21D393',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  logoText: {
    fontSize: scale(48),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  /* Glow behind the logo */
  logoGlow: {
    position: 'absolute',
    width: scale(140),
    height: scale(140),
    borderRadius: scale(70),
    backgroundColor: 'rgba(33, 211, 147, 0.30)',
    zIndex: 1,
  },
  pulseDot: {
    position: 'absolute',
    top: scale(12),
    right: scale(12),
    width: scale(12),
    height: scale(12),
    borderRadius: scale(6),
    backgroundColor: '#FFFFFF',
    zIndex: 3,
  },
  appName: {
    fontSize: scale(36),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 2,
    marginTop: verticalScale(24),
  },
  tagline: {
    fontSize: scale(14),
    fontWeight: '400',
    color: 'rgba(255, 255, 255, 0.50)',
    marginTop: verticalScale(8),
    letterSpacing: 0.5,
  },
  /* Loading dots */
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    marginTop: verticalScale(48),
  },
  dot: {
    width: scale(8),
    height: scale(8),
    borderRadius: scale(4),
    backgroundColor: 'rgba(33, 211, 147, 0.80)',
  },
});

export default styles;

import { StyleSheet, Dimensions, Animated } from 'react-native';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#1a1a1a',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    width: '100%',
    alignItems: 'center',
  },
  title: {
    fontSize: 42,
    fontWeight: '900',
    marginBottom: 10,
    color: '#33ccff',
    textAlign: 'center',
    letterSpacing: 3,
    textShadowColor: '#ff3366',
    textShadowOffset: { width: -2, height: 2 },
    textShadowRadius: 0,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    color: '#cccccc',
    paddingHorizontal: 20,
    lineHeight: 22,
    letterSpacing: 1,
  },
  inputContainer: {
    width: width - 40,
    marginBottom: 20,
    position: 'relative',
  },
  input: {
    width: '100%',
    height: 60,
    borderWidth: 3,
    borderColor: '#333333',
    borderRadius: 15,
    paddingHorizontal: 20,
    backgroundColor: '#2a2a2a',
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
  inputFocused: {
    borderColor: '#ff3366',
    backgroundColor: '#2f2f2f',
    shadowColor: '#ff3366',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 10,
  },
  button: {
    width: width - 40,
    height: 60,
    backgroundColor: '#ff3366',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
    shadowColor: '#ff3366',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
  buttonPressed: {
    backgroundColor: '#ff0044',
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 2,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  footer: {
    flexDirection: 'row',
    marginTop: 20,
    alignItems: 'center',
  },
  link: {
    color: '#33ccff',
    fontWeight: 'bold',
    marginTop: 10,
    fontSize: 14,
    textDecorationLine: 'none',
    letterSpacing: 1,
  },
  normalText: {
    color: '#cccccc',
    fontSize: 14,
  },
  decorativeLine: {
    width: width - 80,
    height: 2,
    backgroundColor: '#333333',
    marginVertical: 25,
  },
  graffitiAccent: {
    position: 'absolute',
    top: 50,
    right: 30,
    width: 20,
    height: 20,
    borderWidth: 3,
    borderColor: '#00ff99',
    transform: [{ rotate: '45deg' }],
    opacity: 0.5,
  },
  graffitiAccent2: {
    position: 'absolute',
    bottom: 80,
    left: 40,
    width: 15,
    height: 15,
    borderWidth: 2,
    borderColor: '#ffcc00',
    borderRadius: 10,
    opacity: 0.5,
  },
});

export const animaciones = {
  fadeIn: (value: Animated.Value) => ({
    opacity: value,
  }),
  slideUp: (value: Animated.Value) => ({
    transform: [{ translateY: value }],
  }),
  scale: (value: Animated.Value) => ({
    transform: [{ scale: value }],
  }),
};
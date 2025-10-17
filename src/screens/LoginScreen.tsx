import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Animated, ScrollView } from 'react-native';
import { styles, animaciones } from '../styles/AuthStyles';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

type Props = {
  navigation: LoginScreenNavigationProp;
};

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isButtonPressed, setIsButtonPressed] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogin = () => {
    console.log('Login pressed');
  };

  return (
    <ScrollView 
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Animated.View 
          style={[
            styles.content,
            animaciones.fadeIn(fadeAnim),
            animaciones.slideUp(slideAnim),
            animaciones.scale(scaleAnim)
          ]}
        >
          <Text style={styles.title}>ART & STYLE</Text>
          <Text style={[styles.title, { fontSize: 36, color: '#ff3366', marginBottom: 20 }]}>BARBER</Text>
          <Text style={styles.subtitle}>
            Estilo urbano • Cortes premium • Arte callejero
          </Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={[
                styles.input,
                focusedInput === 'email' && styles.inputFocused
              ]}
              placeholder="CORREO ELECTRÓNICO"
              placeholderTextColor="#666"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              onFocus={() => setFocusedInput('email')}
              onBlur={() => setFocusedInput(null)}
            />
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={[
                styles.input,
                focusedInput === 'password' && styles.inputFocused
              ]}
              placeholder="CONTRASEÑA"
              placeholderTextColor="#666"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              onFocus={() => setFocusedInput('password')}
              onBlur={() => setFocusedInput(null)}
            />
          </View>

          <TouchableOpacity
            style={[
              styles.button,
              isButtonPressed && styles.buttonPressed
            ]}
            onPress={handleLogin}
            onPressIn={() => setIsButtonPressed(true)}
            onPressOut={() => setIsButtonPressed(false)}
            activeOpacity={0.9}
          >
            <Text style={styles.buttonText}>INICIAR SESIÓN</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => navigation.navigate('ForgotPassword')}
            style={{ marginTop: 10 }}
          >
            <Text style={styles.link}>¿OLVIDASTE TU CONTRASEÑA?</Text>
          </TouchableOpacity>

          <View style={styles.decorativeLine} />

          <View style={styles.footer}>
            <Text style={styles.normalText}>¿NO TIENES CUENTA? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.link}>REGÍSTRATE</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
        
        <View style={styles.graffitiAccent} />
        <View style={styles.graffitiAccent2} />
      </View>
    </ScrollView>
  );
};

export default LoginScreen;
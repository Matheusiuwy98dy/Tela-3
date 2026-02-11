import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.phone}>
        <View style={styles.screen}>
          <View style={styles.avatar} />

          <Text style={styles.label}>Email</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Digite seu email" 
            placeholderTextColor="#888"
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            placeholderTextColor="#888"
            secureTextEntry
          />

          <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.buttonText}>Logar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.registerButton}>
            <Text style={styles.buttonText}>Cadastre-se</Text>
          </TouchableOpacity>

          <Text style={styles.forgot}>Esqueceu a senha?</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },

  phone: {
    width: width,
    height: height,
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
    alignItems: 'center',
  },

  screen: {
    width: '85%',
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#ccc',
    alignSelf: 'center',
    marginBottom: 30,
  },

  label: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 5,
  },

  input: {
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 45,
  },

  loginButton: {
    backgroundColor: '#2ecc71',
    borderRadius: 10,
    padding: 15,
    marginTop: 25,
    alignItems: 'center',
  },

  registerButton: {
    backgroundColor: '#27ae60',
    borderRadius: 10,
    padding: 15,
    marginTop: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  forgot: {
    marginTop: 20,
    textAlign: 'center',
    fontSize: 14,
    color: '#333',
  },
});

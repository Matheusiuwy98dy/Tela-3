import React, { useState } from 'react';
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
  const [screen, setScreen] = useState('login');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.phone}>
        <View style={styles.screen}>

          {/* LOGIN */}
          {screen === 'login' && (
            <>
              <Text style={styles.title}>Login</Text>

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

              <TouchableOpacity style={styles.mainButton}>
                <Text style={styles.buttonText}>Logar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => setScreen('cadastro')}
              >
                <Text style={styles.buttonText}>Cadastre-se</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setScreen('recuperar')}>
                <Text style={styles.forgot}>Esqueceu a senha?</Text>
              </TouchableOpacity>
            </>
          )}

          {/* CADASTRO */}
          {screen === 'cadastro' && (
            <>
              <Text style={styles.title}>Cadastro</Text>

              <Text style={styles.label}>Nome</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite seu nome"
                placeholderTextColor="#888"
              />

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

              <TouchableOpacity style={styles.mainButton}>
                <Text style={styles.buttonText}>Cadastrar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => setScreen('login')}
              >
                <Text style={styles.buttonText}>Voltar</Text>
              </TouchableOpacity>
            </>
          )}

          {/* RECUPERAR SENHA */}
          {screen === 'recuperar' && (
            <>
              <Text style={styles.title}>Esqueceu a senha</Text>

              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite seu email"
                placeholderTextColor="#888"
              />

              <TouchableOpacity style={styles.mainButton}>
                <Text style={styles.buttonText}>Enviar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => setScreen('login')}
              >
                <Text style={styles.buttonText}>Voltar</Text>
              </TouchableOpacity>
            </>
          )}

        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },

  phone: {
    width: width * 0.95,
    height: height * 0.9,
    backgroundColor: '#f2f2f2',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 15,
  },

  screen: {
    width: '90%',
    height: '88%',
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 25,
    justifyContent: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  label: {
    fontSize: 18,
    marginTop: 15,
    marginBottom: 8,
  },

  input: {
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 55,
    fontSize: 16,
  },

  mainButton: {
    backgroundColor: '#2ecc71',
    borderRadius: 15,
    padding: 18,
    marginTop: 30,
    alignItems: 'center',
  },

  secondaryButton: {
    backgroundColor: '#27ae60',
    borderRadius: 15,
    padding: 18,
    marginTop: 15,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },

  forgot: {
    marginTop: 25,
    textAlign: 'center',
    fontSize: 16,
    color: '#333',
  },
});

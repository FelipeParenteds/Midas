import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from 'react';
import { Image, Pressable, Text, TextInput, View } from "react-native";
import { auth } from '../src/firebase.config';
import { styles } from '../src/styles';

const LOGO_SOURCE = require('../assets/images/midas.png');


export default function App(){
  const [userMail, setUserMail] = useState('');
  const [userPass, setUserPass] = useState('');
  const router = useRouter();

  function replacePass() {
    router.replace('/replacePass');
  }

  function newUser(){
    router.replace('/newUser')
  }

  function userLogin(){
    signInWithEmailAndPassword(auth, userMail, userPass)
    .then((userCredential) => {
      const user = userCredential.user;
      router.replace('/home');
    })
    .catch((error) => {
      const erroCode = error.code;
      const errorMessage = error.message;
      alert(errorMessage);
    })
    }
  
    return (
        
        
        <View style={styles.container}>
        <Image
            source={LOGO_SOURCE}
            style={styles.logo} 
            resizeMode="contain"
        />
        <Text style={styles.fromTitle}>Midas</Text>
        <TextInput style={styles.fromInput}
        placeholder="Informe o Email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        value={userMail}
        onChangeText={setUserMail}
        />
        <TextInput style={styles.fromInput}
        placeholder="Informe a Senha"
        autoCapitalize="none"
        secureTextEntry
                value={userPass}
        onChangeText={setUserPass}
        />
        <Pressable style={styles.fromButton}
        onPress={userLogin}
        >
            <Text style={styles.textButton}>Logar</Text>
        </Pressable>
        <View style={styles.subContainer}>
            <Pressable
              onPress={replacePass}
            >
                <Text style={styles.subTextButton}>Esqueci a senha</Text>
            </Pressable>

            <Pressable style={styles.subButton}>
                <Text 
                style={styles.subTextButton}
                onPress={newUser}
                >Cadastrar usuário</Text>
            </Pressable>
        </View>
         <StatusBar style="auto" />
         
        </View>
    );

}
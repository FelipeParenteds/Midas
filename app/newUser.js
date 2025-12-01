import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { auth } from '../src/firebase.config';
import { styles } from '../src/styles';

export default function NewUser() {
    const [userMail, setUserMail] = useState('');
    const [userPass, setUserPass] = useState('');
    const [userRePass, setUserRePass] = useState('');
    const router=useRouter();

    function newUser(){
        if (userMail === '' || userPass === '' || userRePass === ''){
            alert('Todos os campos devem ser preenchidos');
        }
        if (userPass !== userRePass){
            alert('a senha e a confirmação não são iguais');
            return  
        } else {
            createUserWithEmailAndPassword( auth, userMail, userPass )
            .then((userCredencial) => {
                const user = UserCredencial.user;
                alert ('O usuário ' + userMail + ' foi criado. Faça o login');
                router.replace('/');
            })
            .catch((error) => {         
            const errorMessage = error.errorMessage;
            alert(errorMessage);
            router.replace('/') 
            });
        
        }
    
    }

    function back(){
        router.replace('/')
    }

    return(
        <View style={styles.container}>
            <Text style={styles.fromTitle}>Novo Usuário</Text>
        
        <TextInput
        style={styles.fromInput}
        placeholder="Email de usuário"
        keyboardType="email-address"
        autoCapitalize='none'
        value={userMail}
        onChangeText={setUserMail}
        />
        <TextInput
        style={styles.fromInput}
        placeholder='Senha de usuário'
        autoCapitalize='none'
        secureTextEntry
        value={userPass}
        onChangeText={setUserPass}
        />
         <TextInput
        style={styles.fromInput}
        placeholder='Repita a senha'
        autoCapitalize='none'
        secureTextEntry
        value={userRePass}
        onChangeText={setUserRePass}
        />
        <Pressable
            style={styles.fromButton}
            onPress={newUser}
        >
            <Text style={styles.textButton}>
                Cadastrar
            </Text>    
        </Pressable>
        <Pressable
            style={styles.fromBackButton}
            onPress={back}
        >
            <Text style={styles.textBackButton}>
                Voltar
            </Text>    
        </Pressable>
        </View>
    );
}
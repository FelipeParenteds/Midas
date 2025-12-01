import { useRouter } from "expo-router";
import { sendPasswordResetEmail } from "firebase/auth";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { auth } from "../src/firebase.config";
import { styles } from "../src/styles";

export default function ReplacePass(){
    const [userMail, setUserMail] = useState('');
    const router = useRouter();

    function ReplacePass() {
        if(userMail !== ''){
            sendPasswordResetEmail(auth, userMail)
            .then(() => {
                alert("Foi enviado um email para:" + userMail + ". verifique seu email." ); 
                router.replace('/')
            })
            .catch((error) => {
                const errorMessage = error.messege;
                alert("Alguma coisa não deu certo." + errorMessage + ". Tente novamente ou pressione voltar" );
                return;
            });
        }else {
            alert("Email não é válido para redefinição de senha");
            return;
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.fromTitle}>Redefinição de senha</Text>
            <TextInput
            style={styles.fromInput}
            placeholder="Informe o email"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            value={userMail}
            onChangeText={setUserMail}
            />
        <Pressable
            style={styles.fromButton}
            onPress={ReplacePass}
        >
            <Text style={styles.textButton}>Enviar</Text>
        </Pressable>
        <View style={styles.subContainer}>
        <Pressable
            onPress={() => router.push("/")}
        >
            <Text>Voltar</Text>
            </Pressable>    
        </View>
    </View>
    );

}
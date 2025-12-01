import Feather from '@expo/vector-icons/Feather';
import { router } from 'expo-router';
import { signOut } from 'firebase/auth';
import { useEffect, useState } from "react";
import { Alert, ScrollView, StatusBar, StyleSheet, TouchableOpacity, View } from "react-native";
import { Card, Text, useTheme } from 'react-native-paper';
import { auth } from '../src/firebase.config';

const formatarValor = (valor) => {
    return `R$ ${parseFloat(valor).toFixed(2).replace('.', ',')}`;
};

const saldoAtual = 1314.70;
const entradasTotal = 2500.00;
const saidasTotal = 1185.30; 



const localStyles = StyleSheet.create({

    screenContainer: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        paddingTop: 0, 
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#3B3DBF',
        paddingVertical: 15,
        paddingHorizontal: 15,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
    },
    menuButton: {
        paddingRight: 15,
    },
    headerTitle: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    
    menuContainer: {
        position: 'absolute',
        top: 65, 
        left: 0,
        width: 250,
        backgroundColor: 'white',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        zIndex: 50,
        paddingVertical: 10,
        borderRadius: 4,
    },
    menuItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    menuText: {
        fontSize: 16,
        color: '#333',
    },

    resumoContainer: {
        flexDirection: 'row',
        paddingHorizontal: 15,
        marginBottom: 20,
        height: 150,
        marginTop: 80, 
    },
    cardBase: {
        borderRadius: 12,
        elevation: 4,
        padding: 0, 
        justifyContent: 'center',
    
    
    },
    cardContent: {
        paddingHorizontal: 16, 
        paddingBottom: 16,
    },
    saldoCard: {
        flex: 2.5,
        marginRight: 10,
        padding: 16,
    },
    cardLabel: {
        color: '#FFF',
        fontSize: 16,
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    cardValue: {
        color: '#FFF',
        fontWeight: 'bold',
    },
    miniCardWrapper: {
        flex: 1,
        marginLeft: 10,
        flexDirection: 'column',
        justifyContent: 'space-between',
    },
    miniCardItem: {
        flex: 1,
        justifyContent: 'center',
    },
    miniCardLabel: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: 'bold',
        textAlign: 'center',
        paddingTop: 12,
    },
    miniCardValue: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});



export default function Home() {
    
    const [ listBalance, setListBalance] = useState([]);
    const [menuVisible, setMenuVisible] = useState(false);
    const [dateMoviments, setDateMoviments] = useState(new Date());

    const theme = useTheme(); 
    
    useEffect(()=>{
    }, []);

    const handleLogout = () => {
        Alert.alert(
            "Sair da conta?",
            "Você tem certeza que deseja fazer logout?",
            [
                { text: "Cancelar", style: "cancel" },
                { 
                    text: "Sair", 
                    onPress: async () => {
                        try {
                            await signOut(auth);
                            router.replace('/'); 
                        } catch (error) {
                            Alert.alert("Erro", "Falha ao sair da conta.");
                        }
                     } 
                   }
               ]
           );
        setMenuVisible(false);
    };

    
    
 
      const handleNewTransaction = () => {
        setMenuVisible(false);
        router.push('/newMovimentation'); 
    };


    return (
        <View style={{ flex: 1, backgroundColor: localStyles.screenContainer.backgroundColor }}>
          <StatusBar barStyle="light-content" backgroundColor="#3B3DBF" />
            
        
            <View style={localStyles.header}>
                <TouchableOpacity 
                    style={localStyles.menuButton}
                    onPress={() => setMenuVisible(!menuVisible)}>
                    <Feather name="menu" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text variant="titleLarge" style={localStyles.headerTitle}>Minhas movimentações</Text>
            </View>

          
          {menuVisible && (
              <View style={localStyles.menuContainer}>           
                  <TouchableOpacity 
                        style={localStyles.menuItem} 
                        onPress={handleNewTransaction}>
                        <Text style={localStyles.menuText}>Nova Movimentação</Text> 
                  </TouchableOpacity>
                  <TouchableOpacity 
                        style={localStyles.menuItem} 
                        onPress={handleLogout}>
                        <Text style={[localStyles.menuText, { color: 'red' }]}>Logout</Text>
                    </TouchableOpacity>
                </View>
            )}

            
            <ScrollView style={localStyles.screenContainer}> 
                
                <View style={localStyles.resumoContainer}> 
                    
                
                    <Card style={[localStyles.cardBase, localStyles.saldoCard, { backgroundColor: '#3B3DBF' }]}>
                        <Text variant="labelLarge" style={localStyles.cardLabel}>Saldo atual</Text>
                        <Card.Content style={localStyles.cardContent}>
                            <Text variant="headlineMedium" style={localStyles.cardValue}>{formatarValor(saldoAtual)}</Text>
                        </Card.Content>
                    </Card>
                    
                    <View style={localStyles.miniCardWrapper}>
                        <Card style={[localStyles.cardBase, localStyles.miniCardItem, { backgroundColor: '#009944' }]}>
                            <Text variant="labelLarge" style={localStyles.miniCardLabel}>Entradas</Text>
                            <Card.Content style={localStyles.cardContent}>
                                <Text variant="headlineMedium" style={localStyles.miniCardValue}>{formatarValor(entradasTotal)}</Text>
                            </Card.Content>
                        </Card>


                        <Card style={[localStyles.cardBase, localStyles.miniCardItem, { backgroundColor: '#FF663A', marginTop: 10 }]}>
                            <Text variant="labelLarge" style={localStyles.miniCardLabel}>Saídas</Text>
                            <Card.Content style={localStyles.cardContent}>
                                <Text variant="headlineMedium" style={localStyles.miniCardValue}>{formatarValor(saidasTotal)}</Text>
                            </Card.Content>
                        </Card>
                    </View>

               </View>

            </ScrollView>
        </View>
    );
}
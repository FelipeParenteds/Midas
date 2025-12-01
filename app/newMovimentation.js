import Feather from '@expo/vector-icons/Feather';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, Text, TextInput, useTheme } from 'react-native-paper';
export default function NovaMovimentacao() {
    const [transactionName, setTransactionName] = useState('');
    const [transactionValue, setTransactionValue] = useState('');
    const [transactionType, setTransactionType] = useState('receita'); 
    const theme = useTheme(); 
    const headerBackgroundColor = '#F5F5F5'; 
    const headerTextColor = '#333'; 
    const buttonActiveColor = theme.colors.primary;
    const buttonInactiveColor = theme.colors.backdrop; 
    const buttonTextColor = 'white'; 

    const handleGoBack = () => {
        router.back();
    };

    const handleRegisterTransaction = () => {
        const parsedValue = parseFloat(transactionValue.replace(',', '.'));

        if (transactionName.trim() === '' || isNaN(parsedValue) || parsedValue <= 0) {
            Alert.alert(
                "Erro de Validação",
                "Por favor, insira um nome/descrição e um valor numérico positivo."
            );
            return;
        }

        const typeText = transactionType === 'receita' ? 'Receita' : 'Despesa';
        const operationText = transactionType === 'receita' ? 'somado ao' : 'subtraído do';

        Alert.alert(
            "Sucesso!",
            `Movimentação de ${typeText} registrada:\n` +
            `- Nome: ${transactionName}\n` +
            `- Valor: R$ ${parsedValue.toFixed(2).replace('.', ',')}\n\n` +
            `(Este valor será ${operationText} seu saldo.)`,
            [
                { 
                    text: "OK", 
                    onPress: () => {
                       
                        router.replace('/home'); 
                    } 
                }
            ]
        );

     
        setTransactionName('');
        setTransactionValue('');
        setTransactionType('receita');
    };

    return (
        <KeyboardAvoidingView 
            style={{ flex: 1 }} 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <ScrollView 
                contentContainerStyle={localStyles.container}
                keyboardShouldPersistTaps="handled" >
                
                <View style={[localStyles.header, { backgroundColor: headerBackgroundColor }]}>
                    <TouchableOpacity onPress={handleGoBack} style={localStyles.backButton}>
                        <Feather name="menu" size={24} color={headerTextColor} />
                    </TouchableOpacity>
                    <Text style={[localStyles.headerTitle, { color: headerTextColor }]}>Registrando</Text>
                </View>


                <View style={localStyles.formContent}>
                    <Text style={localStyles.sectionTitle}>Registrar</Text>

                    <TextInput
                        label="Nome"
                        value={transactionName}
                        onChangeText={setTransactionName}
                        mode="outlined"
                        style={localStyles.input}
                        outlineColor={theme.colors.outline}
                        activeOutlineColor={theme.colors.primary}
                    />

                    <TextInput
                        label="Valor desejado"
                        value={transactionValue}
                        onChangeText={setTransactionValue}
                        mode="outlined"
                        keyboardType="numeric"
                        style={localStyles.input}
                        outlineColor={theme.colors.outline}
                        activeOutlineColor={theme.colors.primary}
                    />

            
                    <View style={localStyles.typeSelectionContainer}>
                        <Button
                            icon="arrow-up"
                            mode={transactionType === 'receita' ? 'contained' : 'outlined'}
                            onPress={() => setTransactionType('receita')}
                            style={[
                                localStyles.typeButton, 
                                { 
                                    backgroundColor: transactionType === 'receita' ? '#3B3DBF' : 'transparent',
                                    borderColor: transactionType === 'receita' ? '#3B3DBF' : theme.colors.outline,
                                }
                            ]}
                            labelStyle={{ color: transactionType === 'receita' ? buttonTextColor : theme.colors.onSurface }}
                            contentStyle={{height: 50}} 
                        >
                            Receita
                        </Button>
                         <Button
                            icon="arrow-down"
                            mode={transactionType === 'despesa' ? 'contained' : 'outlined'}
                            onPress={() => setTransactionType('despesa')}
                            style={[
                             localStyles.typeButton, { 
                                    backgroundColor: transactionType === 'despesa' ? '#3B3DBF' : 'transparent',
                                    borderColor: transactionType === 'despesa' ? '#3B3DBF' : theme.colors.outline,
                                    marginLeft: 10,
                                }
                            ]}
                            labelStyle={{ color: transactionType === 'despesa' ? buttonTextColor : theme.colors.onSurface }}
                            contentStyle={{height: 50}}>
                            Despesa
                        </Button>
                     </View>


                 <Button
                    mode="contained"
                    onPress={handleRegisterTransaction}
                    style={localStyles.registerButton}
                    labelStyle={localStyles.registerButtonLabel}
                    buttonColor="#009944" >
                        Registrar
                    </Button>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const localStyles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 15,
        backgroundColor: '#F5F5F5', 
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 15, 
    
    },
    backButton: {
        marginRight: 10,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    formContent: {
        padding: 20,
        flex: 1, 
   
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    input: {
        marginBottom: 15,
        backgroundColor: 'white', 
    
    },
    typeSelectionContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    typeButton: {
        flex: 1, 
        borderWidth: 1, 
        borderRadius: 8,
        justifyContent: 'center', 
    
    },
    registerButton: {
        marginTop: 20,
        height: 50,
        justifyContent: 'center',
        borderRadius: 8,
    },
    registerButtonLabel: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});
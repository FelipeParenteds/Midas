import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, View } from 'react-native';
import { Card, Text } from 'react-native-paper';

export default function MovimentacaoItem({ data, formatarValor }) {
    

    const isReceita = data.tipo === 'receita';
    const iconName = isReceita ? 'arrow-up' : 'arrow-down';
    const tagColor = isReceita ? '#009944' : '#FF663A'; 
    const textColor = isReceita ? '#009944' : '#FF663A'; 
    const valueDisplay = formatarValor(data.valor);
    const tipoDisplay = isReceita ? 'receita' : 'despesa';

    return (
        <Card style={localStylesItem.card}>
            <View style={localStylesItem.contentContainer}>
                
            <View style={localStylesItem.leftContainer}>
                    <View style={[localStylesItem.tag, { backgroundColor: tagColor }]}>
                    <Feather name={iconName} size={14} color="white" />
                        <Text style={localStylesItem.tagText}>{tipoDisplay}</Text>
                    </View>
                    <Text variant="bodyLarge" style={localStylesItem.nomeText}>
                        {data.nome}
                    </Text>
                 </View>

                <Text variant="titleLarge" style={[localStylesItem.valorText, { color: textColor }]}>
                    {valueDisplay}
                </Text>
             </View>
        </Card>
    );
}

const localStylesItem = StyleSheet.create({
    card: {
        marginHorizontal: 15,
        marginBottom: 10,
        borderRadius: 8,
        elevation: 2,
        backgroundColor: 'white',
        paddingVertical: 15, 
        paddingHorizontal: 15,
    },
    contentContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
  
    },
    leftContainer: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        flex: 1, 
    },
    tag: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 4,
        marginBottom: 4,
   
    },
    tagText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 4,
        textTransform: 'uppercase',
    },
    nomeText: {
        fontSize: 16,
        color: '#333',
        marginTop: 4,
    },
    valorText: {
        fontWeight: 'bold',
        fontSize: 18,
    },
});
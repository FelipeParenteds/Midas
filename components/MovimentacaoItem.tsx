import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';

// Importa a função formatarValor do arquivo de utilidades (suba um nível de pasta para app/)
import { formatarValor } from '../app/utils'; // <-- CORREÇÃO: Importação direta do utils.js

// 1. Define a interface (tipagem) para os props que o componente espera
interface MovimentacaoItemProps {
  data: {
    id: string;
    nome: string;
    tipo: 'receita' | 'despesa';
    valor: number; // Agora esperamos que 'valor' seja um number
    dateDisplay: string;
  };
}

const MovimentacaoItem: React.FC<MovimentacaoItemProps> = ({ data }) => {
  const theme = useTheme();

  // Determina o ícone, cor e texto com base no tipo
  const isReceita = data.tipo === 'receita';
  const iconName = isReceita ? 'arrow-up-circle' : 'arrow-down-circle';
  // Cores personalizadas para Receita/Despesa
  const tagColor = isReceita ? '#00B894' : '#FF6B6B'; // Verde para Receita, Vermelho para Despesa
  const valueColor = isReceita ? '#00B894' : '#FF6B6B';
  const tagText = isReceita ? 'RECEITA' : 'DESPESA';

  // 2. Uso da função formatarValor
  const valorFormatado = formatarValor(data.valor);

  return (
    <TouchableOpacity activeOpacity={0.8}>
      <Card style={styles.card}>
        <View style={styles.contentContainer}>
          
          {/* Coluna 1: Ícone e Nome/Data */}
          <View style={styles.infoColumn}>
            {/* Tag de Receita/Despesa com Ícone */}
            <View style={[styles.tag, { backgroundColor: tagColor }]}>
                <Feather name={iconName} size={14} color="white" style={{ marginRight: 4 }} />
                <Text style={styles.tagText}>{tagText}</Text>
            </View>
            
            <Text variant="titleMedium" style={styles.nomeText}>
              {data.nome}
            </Text>
            <Text variant="labelSmall" style={styles.dateText}>
              {data.dateDisplay}
            </Text>
          </View>

          {/* Coluna 2: Valor */}
          <View style={styles.valueColumn}>
            <Text 
              variant="titleMedium" 
              style={[styles.valueText, { color: valueColor, fontWeight: 'bold' }]}
            >
              {/* Exibe o valor formatado */}
              {valorFormatado}
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
  },
  infoColumn: {
    flex: 2,
  },
  valueColumn: {
    flex: 1,
    alignItems: 'flex-end',
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    marginBottom: 5,
    alignSelf: 'flex-start', // Garante que a tag só ocupe o espaço necessário
  },
  tagText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  nomeText: {
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  dateText: {
    color: '#999',
  },
  valueText: {
    // Estilos de cor definidos dinamicamente
  },
});

export default MovimentacaoItem;
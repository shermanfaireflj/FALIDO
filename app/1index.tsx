import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
 
export default function Index({ route }) {
  const { imc } = route.params;
  const valor = imc.toFixed(2);
 
  let classificacao = '';
  let cor = 'black';
 
  if (imc < 18.5) {
    classificacao = 'Abaixo do peso';
    cor = 'blue';
  } else if (imc < 25) {
    classificacao = 'Peso normal';
    cor = 'green';
  } else if (imc < 30) {
    classificacao = 'Sobrepeso';
    cor = 'orange';
  } else {
    classificacao = 'Obesidade';
    cor = 'red';
  }
 
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Seu IMC é: {valor}</Text>
      <Text style={[styles.texto, {color: cor}]}>Classificação: {classificacao}</Text>
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center' },
  texto: { fontSize:20, marginBottom:10 }
});
 
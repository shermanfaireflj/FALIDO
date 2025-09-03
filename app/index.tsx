import { Text, View, TextInput, Pressable, StyleSheet } from "react-native";

export default function Index() {

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor:'#7dec90ff'
      }}
    >
      <Text style={styles.Text}>Calculadora IMC/ aproveite +</Text>

      <Text> Informe seu Peso em "KG !</Text>
      <TextInput style={styles.TextInput}>  </TextInput>

      <Text> Informe sua Altura em "M" !</Text>

      <TextInput style={styles.TextInput2}> </TextInput>



      <Pressable style={styles.Pressable}>Calcula</Pressable>





    </View>
  )
}
const styles = StyleSheet.create({
  TextInput: {
    fontSize: 20,
    color: '#080808ff',
    padding:10,
    backgroundColor: '#14b96cff',
  
  },
  TextInput2: {
    fontSize: 20,
    color: '#080808ff',
    padding: 10,
    backgroundColor: '#14b96cff',
    Weigth: 10,

  }, 
  Text:{
    fontSize:20,
    color: '#21a814ff',
    fontWeight: 'bold',
    
  },
  Pressable:{
    background: '#0b6e18ff',
    fontSize: 20,
    Weigth: 10
  }




})
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import React, {useState} from 'react'

export default function Form() {
  const [number, setNumber] = useState('');
  const [resultado, setResultado] = useState('');

  const duplicar = () => {
    if(!number){
        Alert.alert("Error, coloca un número");
        return;

    }
        const input = parseFloat(number) * 2 ; 
        setResultado(input); 
        Alert.alert("Operación exitosa");
    
  }
    return (
    <View style ={styles.container}>
      <Text style={styles.title}> Ingrese un Número </Text>
      <TextInput style = {styles.input}
      placeholder='.....'
      value={number}
      keyboardType='numeric'
      onChangeText={setNumber}
      > 
      </TextInput>
      <TouchableOpacity style={styles.button} onPress={duplicar}>
        <Text style={styles.buttonText} >Duplicar</Text>
      </TouchableOpacity>
      {resultado !=='' &&(
      <Text style={styles.result}>Resultado {resultado}</Text>
      )}
    </View>
  )
}
  
const styles = StyleSheet.create({  
    container:{
        padding:25,
        backgroundColor: '#ffffff',
        marginHorizontal:70,
        marginTop:80,
        borderRadius:15,

        elevation:15, //sombra de android
        marginBottom:30

    },
    title:{
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#333'
    },
    input:{
        borderWidth: 1.5,
        borderColor: '#e0e0e0', // Borde gris muy sutil
        backgroundColor: '#f9f9f9', // Fondo ligerísimamente gris para el input
        padding: 15, // Input gordito y fácil de tocar
        marginBottom: 20,
        borderRadius: 10 // Curva interna que combina con la tarjeta    
    },
    button:{
        backgroundColor: '#007bff',
        padding: 15, // El botón respira y es clickeable
        borderRadius: 10,
        alignItems: 'center',       
    },
    buttonText:{
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    result:{
        marginTop: 20,
        fontSize: 18,
        fontWeight: 'bold',
        color: '#219d33', 
        textAlign: 'center'
    }

});

import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'

export default function TrafficLight() {
  const [focoColor, setFocoColor] = useState('#3b3e3e');

 const aviso = (color, nameColor)=> {
    setFocoColor(color);
    Alert.alert('El semáforo esta en',  `Esta en color ${nameColor}`)
 }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Semáforo con botones</Text>
      
      {/* 2. ESTILOS DINÁMICOS: Combinamos el estilo base circular con el color del Estado */}
      <View style={[styles.foco, { backgroundColor: focoColor }]} />
      
      <View style={styles.row}>
        <TouchableOpacity 
            style={styles.yellow}
            onPress={()=> aviso('#ffd828', 'amarillo')}
        >
            <Text style={styles.buttonText}>Amarillo</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
            style={styles.red}
            onPress={()=> aviso('#e64a19', 'Rojo')}
        >
            <Text style={styles.buttonText}>Rojo</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
            style={styles.green} 
            onPress={()=>aviso('#219d33','Verde')}
        >
            <Text style={styles.buttonText}>Verde</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#ffffff',
        padding: 25,
        marginHorizontal: 20,
        marginBottom: 20, // Clave: da un respiro hacia abajo por si hay otro componente
        borderRadius: 15,
        alignItems: 'center', // Centramos todo el contenido internamente
        
        // 2. SOMBRAS
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 5,
    },
    title: {
        fontSize: 25,
        fontWeight: 'bold', 
        marginBottom: 30,
        marginBottom: 30
    },  
    foco: {
        width: 120, 
        height: 120,
        borderRadius: 60, 
        marginBottom: 40,
        // Quitamos el backgroundColor de aquí porque ahora viene del Estado
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    green: {
        backgroundColor: '#219d33',
        borderRadius: 10,
        padding: 10
    },
    red: {
        backgroundColor: '#e64a19',
        borderRadius: 10,
        padding: 10
    },
    yellow: {
        backgroundColor: '#ffd828',
        borderRadius: 10,
        padding: 10
    },
    buttonText: {
        color: 'white', 
        fontWeight: 'bold',
        textAlign: 'center'
    }
});
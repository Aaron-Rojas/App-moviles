import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';

// 1. Importamos nuestras 3 piezas del rompecabezas [cite: 285, 287]
import LoginScreen from './src/components/LoginScreen';
import ProfileCard from './src/components/ProfileCard';
import ProductCatalog from './src/components/ProductCatalog';

export default function App() {
  // 2. Nuestro estado inicial. Al abrir la app, valdrá 'login' [cite: 292]
  const [screen, setScreen] = useState('login');

  // 3. Función clave: Evalúa el estado y retorna el componente correcto [cite: 295, 297]
  const renderScreen = () => {
    switch(screen) {
      case 'profile': return <ProfileCard />; 
      case 'catalog': return <ProductCatalog />; 
      default: return <LoginScreen />;
    }
  };

  return (
    <View style={styles.container}>
      {/* 4. La barra de navegación (Menú) [cite: 322] */}
      <View style={styles.navbar}>
        {/* Al presionar, cambiamos el texto guardado en el estado [cite: 323, 324, 325] */}
        <Button title="Login" onPress={() => setScreen('login')} />
        <Button title="Perfil" onPress={() => setScreen('profile')} />
        <Button title="Catálogo" onPress={() => setScreen('catalog')} />
      </View>

      {/* 5. Contenedor dinámico: Aquí se inyecta la pantalla elegida [cite: 326, 327] */}
      <View style={styles.content}>
        {renderScreen()}
      </View>
    </View>
  );
}

// Estilos de la estructura principal [cite: 337]
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eee',
    marginTop:40
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10, 
    backgroundColor: '#fff',
    elevation: 2 // Le da una pequeña sombra a la barra en Android
  },
  content: {
    flex: 1
  }
});
import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

// 1. COMPONENTE INTERNO: Nuestra plantilla base para cualquier producto
function Product({ name, price, imageUri }) {
  // Lógica: Si el precio es mayor a 100, es "caro"
  const expensive = price > 100;

  return (
    <View style={styles.product}>
      <Image source={{ uri: imageUri }} style={styles.productImg} />
      <Text style={styles.name}>{name}</Text>
      
      {/* Combinamos estilos: Si es 'expensive', se añade el color rojo */}
      <Text style={[styles.price, expensive && { color: "red" }]}>
        S/.{price}
      </Text>
    </View>
  );
}

// 2. COMPONENTE PRINCIPAL: La pantalla que exportamos
export default function ProductCatalog() {
  return (
    <View style={styles.container}>
      {/* Usamos nuestra plantilla para el Producto 1 */}
      <Product
        name="Producto 1"
        price={80}
        imageUri="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv7yaX2GXkfyEvDNErxA9qQwnR_JZzALM5ew&s"
      />
      
      {/* Usamos nuestra plantilla para el Producto 2 */}
      <Product
        name="Producto 2"
        price={120}
        imageUri="https://hiraoka.com.pe/media/mageplaza/blog/post/l/o/logitech-mejores_accesorios_de_computo_y_gaming.jpg"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row", // Alinea los elementos de izquierda a derecha
    justifyContent: "space-around", // Reparte el espacio equitativamente
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f4f6f8",
  },
  product: {
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    width: 140,
    elevation: 2, // Sombra para Android
    shadowColor: "#000", // Sombras para iOS (las siguientes 4 líneas)
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 }, 
  },
  productImg: { 
    width: 100, 
    height: 100, 
    marginBottom: 8 
  },
  name: { 
    fontSize: 16, 
    fontWeight: "bold" 
  },
  price: { 
    fontSize: 16, 
    color: "green" 
  },
});
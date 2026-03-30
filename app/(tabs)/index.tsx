import React, { useState } from 'react';
import { View, Text, Image, TextInput, Button, StyleSheet, Alert } from 'react-native';

// 1. COMPONENTE PERSONALIZADO: Tarjeta de Perfil
// Recibe las props desde la pantalla principal para mostrarlas
type PropsTarjeta = {
  nombre: string;
  correo: string;
  urlImagen: string;
};
const TarjetaPerfil = ({ nombre, correo, urlImagen }: PropsTarjeta) => {
  return (
    <View style={styles.tarjeta}>
      <Image source={{ uri: urlImagen }} style={styles.imagen} />
      <Text style={styles.textoNombre}>{nombre}</Text>
      <Text style={styles.textoCorreo}>{correo}</Text>
    </View>
  );
};

// 2. COMPONENTE PRINCIPAL (La Pantalla)
export default function PantallaPerfilEco() {
  // Hook de estado para guardar lo que el usuario escriba en el input
  const [telefono, setTelefono] = useState('');

  // Función que se ejecuta al presionar el botón
  const guardarCambios = () => {
    Alert.alert('¡Actualizado!', `El nuevo teléfono ${telefono} se ha guardado en EcoExpress.`);
  };

  return (
    <View style={styles.contenedorPrincipal}>
      <Text style={styles.tituloPantalla}>Mi Perfil EcoExpress</Text>

      {/* Aquí llamamos a nuestro componente personalizado y le pasamos las props */}
      <TarjetaPerfil 
        nombre="Juan Pérez" 
        correo="juan.eco@correo.com" 
        urlImagen="https://via.placeholder.com/150/2E8B57/FFFFFF?text=JP" // Imagen de internet temporal
      />

      {/* Sección de edición */}
      <View style={styles.seccionFormulario}>
        <Text style={styles.etiqueta}>Actualizar Teléfono:</Text>
        <TextInput
          style={styles.input}
          placeholder="Escribe tu nuevo número..."
          keyboardType="phone-pad"
          value={telefono}
          onChangeText={setTelefono} // Actualiza el estado en tiempo real
        />

        <Button 
          title="Guardar Cambios" 
          color="#2E8B57" // Un verde ecológico para que cuadre con la temática
          onPress={guardarCambios} 
        />
      </View>
    </View>
  );
}

// 3. ESTILOS (StyleSheet con márgenes, colores y efectos visuales)
const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    backgroundColor: '#F0F8FF', // Fondo claro
    padding: 20,
    alignItems: 'center',
    paddingTop: 50,
  },
  tituloPantalla: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E8B57',
    marginBottom: 20,
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 20,
    borderRadius: 15, // REQUERIMIENTO: Efecto visual (bordes redondeados)
    alignItems: 'center',
    marginBottom: 30,
    // REQUERIMIENTO: Efecto visual (Sombras)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5, // Sombra para Android
  },
  imagen: {
    width: 120,
    height: 120,
    borderRadius: 60, // Hace que la imagen sea un círculo perfecto
    marginBottom: 15,
  },
  textoNombre: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  textoCorreo: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  seccionFormulario: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
  },
  etiqueta: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
    fontWeight: '600',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: '#FAFAFA',
  },
});
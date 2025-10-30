import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AddReport() {
  return (
    <View style={styles.container}>

      
      <View style={styles.row}>
        <Ionicons name="location-outline" size={24} color="#555" />
        <View style={styles.rowText}>
          <Text style={styles.label}>Ubicación</Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Activar ubicación</Text>
          </TouchableOpacity>
        </View>
      </View>

      
      <View style={styles.row}>
        <Ionicons name="camera-outline" size={24} color="#555" />
        <View style={styles.rowText}>
          <Text style={styles.label}>Imagen</Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Toca para agregar imagen</Text>
          </TouchableOpacity>
        </View>
      </View>

      
      <View style={styles.row}>
        <Ionicons name="document-text-outline" size={24} color="#555" />
        <View style={styles.rowText}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput 
            style={styles.textInput} 
            placeholder="Describe el problema que quieres reportar" 
            multiline
          />
        </View>
      </View>

      
      <TouchableOpacity style={styles.sendButton}>
        <Text style={styles.sendButtonText}>Enviar reporte</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f2f2f2' },
  row: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 20 },
  rowText: { marginLeft: 10, flex: 1 },
  label: { fontWeight: 'bold', marginBottom: 5 },
  button: { backgroundColor: '#007bff', padding: 8, borderRadius: 5 },
  buttonText: { color: '#fff' },
  textInput: { backgroundColor: '#fff', borderRadius: 5, padding: 10, minHeight: 60 },
  sendButton: { backgroundColor: 'green', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  sendButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

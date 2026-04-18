import { StyleSheet, Text, View } from 'react-native';
import Form from './src/Form';
import TrafiicLight from './src/TrafiicLight';
export default function App() {
  return (
    <View style={styles.container}>
      <Form/>
      <TrafiicLight/>
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dec395',
    
  },
});

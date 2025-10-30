import { TouchableOpacity, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ReportFeed from './Screens/ReportFeed';
import AddReport from './Screens/AddReport';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="ReportFeed">
        <Stack.Screen 
          name="ReportFeed" 
          component={ReportFeed} 
          options={({ navigation }) => ({
            title: 'Feed de Reportes',
            headerRight: () => (
              <TouchableOpacity
                onPress={() => navigation.navigate('AddReport')}
                style={{ marginRight: 10, paddingVertical: 5, paddingHorizontal: 10, backgroundColor: '#007bff', borderRadius: 5 }}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold' }}>+ Agregar</Text>
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen 
          name="AddReport" 
          component={AddReport} 
          options={{ title: 'Agregar Reporte' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import DetailsScreen from './src/screens/DetailsScreen';
import HomeScreen from './src/screens/HomeScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { 
            backgroundColor: '#342638ff',  //  barra
          },
          headerTintColor: '#fff', // Cor do texto na barra (branco)
          headerTitleStyle: { 
            fontWeight: 'bold',
            fontSize: 30,  // Tamanho maior para o título
          },
          headerTitleAlign: 'center', // Centralizando o título
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Pokédex' }}  // Título centralizado
        />
        <Stack.Screen 
          name="Details" 
          component={DetailsScreen} 
          options={{ title: 'Detalhes' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

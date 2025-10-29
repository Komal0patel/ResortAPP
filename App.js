import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Home from './app/Home';
import Guha from './app/Guha';
import Shil from './app/Shilhaandra';
import Jhari from './app/Jhari';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Guhantara" component={Guha} />
        <Stack.Screen name="Shilhaandra" component={Shil} />
        <Stack.Screen name="Jhari" component={Jhari} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

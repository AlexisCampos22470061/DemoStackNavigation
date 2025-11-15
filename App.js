import { NavigationContainer } from '@react-navigation/native';
import Main from './components/Main';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Screen1 from './components/Screen1';
import Screen2 from './components/Screen2';

export default function App() {

const stack = createNativeStackNavigator();
  return (
  <NavigationContainer>
    <stack.Navigator initialRouteName='Home'>
      <stack.Screen 
      name="Home" 
      component={Main} />
      <stack.Screen 
      name="Pantalla1" 
      component={Screen1} />
       <stack.Screen 
      name="Pantalla2" 
      component={Screen2} /> 

    </stack.Navigator>
  </NavigationContainer>
  );
}

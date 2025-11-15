import { StyleSheet, Text, View, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';


export default function Screen2() {
const navigation = useNavigation();

  return (
    <View style={styles.container}>
     <Text style={styles.text}>
        Esta es la pantalla dos
     </Text>
       <Button  title='Ir a Home'
     onPress={()=> navigation.navigate('Home')}
     />
     <Button  title='Ir a Pantalla1'
     onPress={()=> navigation.navigate('Pantalla1')}
     />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  
  text:{
    fontSize: 18,

  }
});
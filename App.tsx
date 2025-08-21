/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */



import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Home from './assignHome/Home';
import Assignment1 from './assign1/Assignment1';
import Assignment2 from './assign2/Assignment2';
import Assignment3 from './assign3/Assignment3';
import Assignment4 from './assign4/Assignment4';
import Assignment5 from './assign5/Assignment5';
import Assignment6 from './assign6/Assignment6';
import Assignment7 from './assign7/Assignment7';
import Assignment8 from './assign8/Assignment8';
import Assignment9 from './assign9/Assignment9';
import Assignment10 from './assign10/Assignment10';


 export type stackScreens = 
    { Home:undefined; 
      Assignment1:undefined;
      Assignment2:undefined;
      Assignment3:undefined;
      Assignment4:undefined;
      Assignment5:undefined;
      Assignment6:undefined;
      Assignment7:undefined;
      Assignment8:undefined;
      Assignment9:undefined;
      Assignment10:undefined;
    };

const Stack = createNativeStackNavigator<stackScreens>();

function App() {
    return (
    // <View>
    //   <Assignment1 />
    // </View>
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Assignment1" component={Assignment1} options={{ title: 'Simple Counter App' }} />
        <Stack.Screen name="Assignment2" component={Assignment2} options={{ title: 'Personalized Greeting Component' }} />
        <Stack.Screen name="Assignment3" component={Assignment3} options={{ title: 'Toggle Text Visibility' }} />
        <Stack.Screen name="Assignment4" component={Assignment4} options={{ title: 'Timer Component' }} />
        <Stack.Screen name="Assignment5" component={Assignment5} options={{ title: 'Input Handling' }} />
        <Stack.Screen name="Assignment6" component={Assignment6} options={{ title: 'Todo List' }} />
        <Stack.Screen name="Assignment7" component={Assignment7} options={{ title: 'Responsive Card' }} />
        <Stack.Screen name="Assignment8" component={Assignment8} options={{ title: 'Memoized Component' }} />
        <Stack.Screen name="Assignment9" component={Assignment9} options={{ title: 'Custom Hook' }} />
        <Stack.Screen name="Assignment10" component={Assignment10} options={{ title: 'Dark Mode Toggle' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;

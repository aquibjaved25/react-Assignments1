import { StatusBar, StyleSheet, useColorScheme, View,Text,Button,Alert } from 'react-native';
import Greeting from './greetingcomp';

const Assignment2 = () => {
  return (
    <View style={styles.container}>
      <Greeting msg="Hey World" count={5} ><Text>This is a simple example of using props in React Native.</Text></Greeting>
      <View style={{ marginVertical: 10 }} />
      <Greeting msg="Hello World" count={10} ><Text>This is a simple example of using props in React Native.</Text></Greeting>
      <View style={{ marginVertical: 10 }} />
      <Greeting msg="Hi World" count={15} ><Text>This is a simple example of using props in React Native.</Text></Greeting>
      <View style={{ marginVertical: 10 }} />
      <Greeting msg="Props Example" count={20} ><Text>This is a simple example of using props in React Native.</Text></Greeting>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Assignment2;

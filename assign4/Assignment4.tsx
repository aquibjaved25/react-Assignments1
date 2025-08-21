import { use, useEffect, useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View,Text,Button,Alert } from 'react-native';

const Assignment4 = () => {
    const [timer, setTimer] = useState(0);
    
    useEffect(() => {
        let secondsTimer = setInterval(() => {
        setTimer(prev => prev + 1);
    }, 1000);
         return () => clearInterval(secondsTimer);
    }, []);
  return (
    <View style={styles.container}>
      <Text>Assignment 4</Text>
      <Text>Timer: {timer} seconds</Text>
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

export default Assignment4;
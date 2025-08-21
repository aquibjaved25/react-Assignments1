import { StatusBar, StyleSheet, useColorScheme, View,Text,Button,Alert } from 'react-native';
import React, { useEffect, useState } from 'react'


const Assignment1 = () => {
  const [count, setCount] = useState(0)
  return (
     <View
          style={styles.container}>
          <Text>Counter: {count}</Text>
          <View style={styles.rowcontainer}>
          <View style={styles.buttonContainer}>
          <Button
                    title="Increment"
                    onPress={() => setCount((count) => count + 1)}
                />
                </View>
                <View style={styles.buttonContainer}>
                <Button
    
                    
                    title="Decrement"
                    onPress={() =>
                    {
                      if(count==0){
                      Alert.alert(
                        'Cant go below zero !')
                      }else{
                        setCount((count) => count - 1)
                      }
                      }
                      }
                />
                </View>
                </View>
        </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,    
    padding:16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white'
  }, 
  rowcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
   buttonContainer: {
    padding:16,
    flex: 1,
  }
});

export default Assignment1;
import { StatusBar, StyleSheet, useColorScheme, View, Text, Button, Alert, TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';
import Name from './Name';

const Assignment8 = () => {
  const [count, setCount] = useState(0)
  const [name, setName] = useState("");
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
            onPress={() => {
              if (count == 0) {
                Alert.alert(
                  'Cant go below zero !')
              } else {
                setCount((count) => count - 1)
              }
            }
            }
          />
        </View>
      </View>

      <TextInput
        value={name}
        style={styles.textInputStyle}
        placeholder="Enter a todo item"
        keyboardType='default'
        onChangeText={text => setName(text)}
      />

      <Name name={name} />



    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: 'white'
  },
  rowcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainer: {
    padding: 16,
    flex: 1,
  },
  textInputStyle: {
    marginVertical: 20,
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    width: '90%',
    marginBottom: 20,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
});

export default Assignment8;
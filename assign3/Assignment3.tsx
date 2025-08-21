import { StatusBar, StyleSheet, useColorScheme, View,Text,Button,Alert } from 'react-native';
import React, { useEffect, useState } from 'react'

const Assignment3 = () => {
  const [visible, setVisible] = useState(true);
  return (
    <View style={styles.container}>
      {visible ? <Text style={styles.text}>Assignment 3</Text> : null }
      
      <Button
        title="Press me"
        onPress={() => setVisible(!visible)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
  },
});

export default Assignment3;
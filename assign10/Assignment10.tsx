import { StatusBar, StyleSheet, useColorScheme, View, Text, Button, Alert } from 'react-native';
import { useState } from 'react';

const Assignment10 = () => {
  const deviceTheme = useColorScheme();
  const [theme, setTheme] = useState(deviceTheme);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const isDarkMode = theme === 'dark';

  const containerStyle = {
    ...styles.container,
    backgroundColor: isDarkMode ? '#333' : '#FFF',
  };

  const textStyle = {
    ...styles.text,
    color: isDarkMode ? '#FFF' : '#000',
  };

  return (
    <View style={containerStyle}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Text style={textStyle}>Current Theme: {theme}</Text>
      <Button title="Toggle Theme" onPress={toggleTheme} />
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
    fontSize: 20,
    marginBottom: 20,
  },
});

export default Assignment10;
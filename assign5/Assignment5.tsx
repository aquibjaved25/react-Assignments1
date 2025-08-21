import { useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Text, Button, Alert, TextInput } from 'react-native';

const Assignment5 = () => {
    
    const [name, setName] = useState("");
    const [finalName, setFinalName] = useState("");

    const handlePress = (name: string) => {
        setFinalName(name);
    };

    
    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Enter Name"
                placeholderTextColor="green"
                value={name}
                onChangeText={newValue => setName(newValue)}

            />
            <Button
                title="Submit"
                onPress={() => handlePress(name)}
            />
            <Text>{finalName}</Text>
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

export default Assignment5;
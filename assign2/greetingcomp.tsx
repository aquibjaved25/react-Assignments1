import { StyleSheet,Text,View } from "react-native";
import React, { JSX, PropsWithChildren } from 'react';

type propsType = PropsWithChildren<{
    msg: string;
    count: number; // Optional prop
   // children: JSX.Element; // To allow children elements
}>
const Greeting = (props:propsType) => {
    return (
        <View>
            <Text style={styles.text}>Hello, {props.msg} with {props.count}</Text>
            {props.children}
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
        fontSize: 16,
        fontWeight: "bold"
    }
});

export default Greeting;

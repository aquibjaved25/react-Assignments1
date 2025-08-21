import { View, Text } from 'react-native'
import React, {PropsWithChildren}from 'react'

type propsType = PropsWithChildren<{
    name: string; // Optional prop
}>;

let count = 0;
const Name = ({ name }: propsType) => {
  console.log("Name component rendered", name, "Count:", count);
  count++;
  return (
    <View>
      <Text>Name: {name}</Text>
      <Text>Count: {count}</Text>
    </View>
  )
}

export default React.memo(Name);
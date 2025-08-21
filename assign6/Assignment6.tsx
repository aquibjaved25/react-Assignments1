import { useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme,FlatList, View,Text,Button,Alert, TextInput, TouchableOpacity } from 'react-native';

const Assignment7 = () => {
    const [todo, setTodo] = useState("");
    const [ todoArray, setTodoArray ] = useState<string[]>([]);

    const onAddTodo = () => {
        if (todo.trim() === "") {
            Alert.alert("Please enter a todo item");
        } else {
            setTodoArray([...todoArray, todo]);
            setTodo("");
        }
    };
const onRemove = (item: string) => {
       const newTodoArray = todoArray.filter(todoItem => todoItem !== item);
        setTodoArray(newTodoArray);
    };
    return (
        <View style={styles.container}>

            <TextInput
                value={todo}
        style={styles.textInputStyle}
        placeholder="Enter a todo item"
        keyboardType='default'
        onChangeText={text => setTodo(text)}
      />

        <Button
            title="Add Todo"
            onPress={onAddTodo}
        />

        <FlatList style={{ width: '100%' }}
            data={todoArray}
            renderItem={({ item }) => (
                <View style={styles.itemContainer}>
                    <Text style={styles.itemText}>{item}</Text>
                    <TouchableOpacity onPress={() => onRemove(item)} style={styles.crossButton}>
        <Text style={styles.crossText}>✖</Text>
      </TouchableOpacity>

                </View>
            )}
            keyExtractor={(item, index) => index.toString()}
        />

    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    marginVertical: 20,
    fontWeight: 'bold',
  },
  container: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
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
    todoItem: {
    height: 60,
    borderColor: 'gray',
    borderWidth: 1,
    width: '90%',
    marginBottom: 5,
    
    borderRadius: 5,
    
    marginVertical: 15,
    marginHorizontal: 20,
    padding: 10,
    },
    crossText: {
    fontSize: 18,
    color: 'red',
  },
  crossButton: {
    marginLeft: 12,
    padding: 4,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 6,
  
    borderWidth: 1,
    borderColor: '#eee',
  },
  itemText: {
    flex: 1,
    fontSize: 16,
  },
});

export default Assignment7;
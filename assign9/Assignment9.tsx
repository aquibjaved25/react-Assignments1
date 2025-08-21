import { useEffect, useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View,Text,Button,Alert, FlatList, ActivityIndicator } from 'react-native';


type dataType = {  id: string;
  name: string;
  username: string;
  email: string;
};

const Assignment9 = () => {

    const [data, setData] = useState<dataType[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            const json = await response.json();
        
            setData(json);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

  return (
    <View style={styles.container}>
       {loading ? (<ActivityIndicator style={styles.loader} size="large" color="#0000ff" animating={loading} />) : (
      <FlatList style={styles.flatListStyle}
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.username}>{item.username}</Text>
            <Text style={styles.email}>{item.email}</Text>
          </View>
        )}
      />
    )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loader: {
    flex: 1,    
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  username: {
    color: 'gray',
  },
  email: {
    color: 'blue',
  },
  flatListStyle: {
    width: '100%',
    paddingStart: 10,
    paddingEnd: 10
  },
  itemContainer: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginVertical: 5
  }
});

export default Assignment9;
import { StatusBar, StyleSheet, useColorScheme, View,Text,Button,Alert } from 'react-native';

const Assignment7 = () => {
  return (
   

      <View style={styles.container}>
        <View style={[styles.card, styles.cardOne]}>
          <Text style={styles.title}>Title</Text>
          <Text style={styles.description}>Description for Card One</Text>
          </View>

          <View style={[styles.card, styles.cardTwo]}>
          <Text style={styles.title}>Title</Text>
          <Text style={styles.description}>Description for Card Two</Text>
          </View>

          <View style={[styles.card, styles.cardThree]}>
          <Text style={styles.title}>Title</Text>
          <Text style={styles.description}>Description for Card Three</Text>
          </View>

          <View style={[styles.card, styles.cardFour]}>
          <Text style={styles.title}>Title</Text>
          <Text style={styles.description}>Description for Card Four</Text>
          </View>

          <View style={[styles.card, styles.cardFive]}>
          <Text style={styles.title}>Title</Text>
          <Text style={styles.description}>Description for Card Five</Text>
          </View>

          <View style={[styles.card, styles.cardSix]}>
          <Text style={styles.title}>Title</Text>
          <Text style={styles.description}>Description for Card Six</Text>
          </View>
      </View>

  );
};

const styles = StyleSheet.create({
 
  container: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },

  title: {
    fontWeight: 'bold',
    textAlign: 'left',
    paddingLeft: 8,
    paddingTop: 8,
    fontSize: 18,
  },
  description: {
    fontWeight: 'bold',
    textAlign: 'left',
    paddingLeft: 8,
    paddingTop: 4,
    fontSize: 14,
  },
  card: {
    width: '25%',
    height: '25%',
    borderRadius: 10,
    margin: 8,
  },
  cardOne: {
    backgroundColor: '#f9c2ff',
  },
  cardTwo: {
    backgroundColor: '#ef5354',
  },
  cardThree: {
    backgroundColor: '#50dbb4',
  },
  cardFour: {
    backgroundColor: '#5da3fa',
  },
  cardFive: {
    backgroundColor: '#ffd700',
  },
  cardSix: {
    backgroundColor: '#d6cfc7',
  },
});

  

export default Assignment7;
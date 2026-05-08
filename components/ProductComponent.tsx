import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image
} from 'react-native';




type Props = {
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
  
};

export default function ProductComponent(props: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: props.image }} style={styles.image} />

      <Text style={styles.title}>{props.name}</Text>

      <Text>Category: {props.category}</Text>

      <Text>Description: {props.description}</Text>

      

      <Text style={styles.price}>Price: {props.price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#eee',
    padding: 10,
    marginVertical: 5,
    borderRadius: 8
  },

  image: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    marginBottom: 10
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  price: {
    marginTop: 5,
    fontWeight: 'bold'
  }
});
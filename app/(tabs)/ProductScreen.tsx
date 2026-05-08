import React, { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View
} from 'react-native';

import ProductComponent from '../../components/ProductComponent';
import data from '../../data/product.json';

export type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
  
};

export default function ProductScreen() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(data);
  }, []);

  const renderItem = ({ item }: { item: Product }) => (
    <ProductComponent
      name={item.name}
      category={item.category}
      description={item.description}
      price={item.price}
      image={item.image}
      
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Products</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingHorizontal: 18,
    paddingTop: 20,
  },

  header: {
    fontSize: 34,
    fontWeight: '800',
    marginBottom: 24,
    color: '#ffffff',
    letterSpacing: 0.5,
  },

  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    marginBottom: 22,
    overflow: 'hidden',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,

    elevation: 8,
  },

  image: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
  },

  info: {
    padding: 18,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    color: '#111827',
  },

  price: {
    fontSize: 20,
    color: '#2563eb',
    fontWeight: '800',
    marginTop: 6,
  },
});